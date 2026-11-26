#!/usr/bin/env bash
# Run the ZAP A01 access-control plan against a LOCAL EShop (backend on :3000).
# Owner: Hương (23120046).
#   1. reseed the DB          2. log in as the two seeded accounts
#   3. place the orders listed in a01_bola_orders.csv (admin / test user)
#   4. run ZAP (requestor checkpoints + data-driven BOLA rows + custom passive rules)
#   5. reseed the DB again so the run leaves no trace
# Usage: EShop backend running, then:  scripts/zap/run_a01.sh [path/to/eshop-sut] [output dir]
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
SUT="${1:-$HERE/../../eshop-sut}"
OUT="$(mkdir -p "${2:-$HERE/out}" && cd "${2:-$HERE/out}" && pwd)"
API=http://localhost:3000
ZAP_IMAGE=ghcr.io/zaproxy/zaproxy:stable
DATA="$HERE/a01_bola_orders.csv"

reseed() { (cd "$SUT/backend" && node database.js >/dev/null 2>&1); sleep 1; }
token() {
  curl -s -X POST "$API/api/login" -H 'Content-Type: application/json' \
    -d "{\"email\":\"$1\",\"password\":\"$2\"}" | python3 -c 'import json,sys; print(json.load(sys.stdin)["token"])'
}

reseed
ADMIN_TOKEN=$(token admin@eshop.com 'Admin123!')
USER_TOKEN=$(token test@eshop.com 'Test1234!')
checkout() {
  curl -s -X POST "$API/api/checkout" -H "Authorization: Bearer $1" -H 'Content-Type: application/json' \
    -d "{\"total_amount\":30000000,\"shipping_address\":\"$2 address\"}" |
    python3 -c 'import json,sys; print(json.load(sys.stdin)["orderId"])'
}

# Fresh DB -> order ids start at 1, so the CSV order_id must equal the id EShop hands out.
while IFS=, read -r id by _; do
  case "$by" in
    admin) tok=$ADMIN_TOKEN ;;
    test) tok=$USER_TOKEN ;;
    *) continue ;;                      # "none" = id that is never created
  esac
  got=$(checkout "$tok" "$by")
  [ "$got" = "$id" ] || { echo "a01_bola_orders.csv says order $id, EShop created $got" >&2; exit 1; }
done < <(tail -n +2 "$DATA")
ADMIN_ORDER_ID=$(awk -F, '$2 == "admin" { print $1; exit }' "$DATA")
echo "Orders placed from $(basename "$DATA"); admin order used by STT 3: $ADMIN_ORDER_ID"

chmod 777 "$OUT"
# ZAP does not expand ${VAR} inside request headers, so fill the values into a temporary copy of the plan.
# The same step expands the data-driven marker into one request per CSV row.
PLAN="$OUT/.plan_filled.yaml"
USER_TOKEN="$USER_TOKEN" ADMIN_ORDER_ID="$ADMIN_ORDER_ID" python3 - "$HERE/a01_access_control.yaml" "$DATA" "$PLAN" <<'PY'
import csv, os, sys
plan, data, out = sys.argv[1:]
rows = "".join(
    f'      - name: BOLA order {r["order_id"]} ({r["placed_by"]})\n'
    f'        url: http://localhost:3000/api/orders/{r["order_id"]}\n'
    f'        method: GET\n'
    f'        headers:\n'
    f'          - "Authorization:Bearer ${{USER_TOKEN}}"\n'
    f'        responseCode: {r["expected_code"]}\n'
    for r in csv.DictReader(open(data)))
t = open(plan).read().replace("      # @BOLA_ROWS@\n", rows)
for k in ("USER_TOKEN", "ADMIN_ORDER_ID"):
    t = t.replace("${%s}" % k, os.environ[k])
open(out, "w").write(t)
PY
docker run --rm --network host -v "$HERE":/zap/wrk:rw -v "$OUT":/zap/wrk/out:rw "$ZAP_IMAGE" \
  zap.sh -cmd -autorun /zap/wrk/out/.plan_filled.yaml 2>&1 |
  sed -E 's/eyJ[A-Za-z0-9_.-]+/<JWT redacted>/g' | tee "$OUT/zap_a01_run.txt" || true
rm -f "$PLAN"

# Data-driven summary: a "Difference" line right after a BOLA request = that row failed its checkpoint.
awk '/Job a01-bola-data-driven requesting URL/ { n++; cur = 1; next }
     cur && /Difference in response code/ { m++ }
     { cur = 0 }
     END { printf "--- data-driven BOLA: %d rows, %d checkpoint mismatches\n", n, m }' \
  "$OUT/zap_a01_run.txt" | tee -a "$OUT/zap_a01_run.txt"

# Custom rule summary: one line per alert raised by the group's passive rules (name ends in "(EShop custom rule)").
python3 - "$OUT/zap_a01_report.json" <<'PY' | tee -a "$OUT/zap_a01_run.txt"
import json, sys
from urllib.parse import urlsplit
try:
    report = json.load(open(sys.argv[1]))
except (OSError, ValueError):
    sys.exit("--- custom rules: no report found")
hits = [(a["name"].replace(" (EShop custom rule)", ""), i["method"], urlsplit(i["uri"]).path)
        for s in report["site"] for a in s["alerts"] if a["name"].endswith("(EShop custom rule)")
        for i in a["instances"]]
print(f"--- custom rules: {len(hits)} alerts")
for name, method, path in sorted(set(hits)):
    print(f"  {name}: {method} {path}")
PY

# Show the state change caused by STT 4 before cleaning up.
echo "--- role of test@eshop.com after the run:"
curl -s "$API/api/users/me" -H "Authorization: Bearer $USER_TOKEN" |
  python3 -c 'import json,sys; u=json.load(sys.stdin); print("role =", u["role"])' | tee -a "$OUT/zap_a01_run.txt"

reseed
echo "DB reseeded."
