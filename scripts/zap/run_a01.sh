#!/usr/bin/env bash
# Run the ZAP A01 access-control plan against a LOCAL EShop (backend on :3000).
# Owner: Hương (23120046).
#   1. reseed the DB          2. log in as the two seeded accounts
#   3. admin places 1 order   4. run ZAP (requestor checkpoints + custom passive rule)
#   5. reseed the DB again so the run leaves no trace
# Usage: EShop backend running, then:  scripts/zap/run_a01.sh [path/to/eshop-sut] [output dir]
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
SUT="${1:-$HERE/../../eshop-sut}"
OUT="$(mkdir -p "${2:-$HERE/out}" && cd "${2:-$HERE/out}" && pwd)"
API=http://localhost:3000
ZAP_IMAGE=ghcr.io/zaproxy/zaproxy:stable

reseed() { (cd "$SUT/backend" && node database.js >/dev/null 2>&1); sleep 1; }
token() {
  curl -s -X POST "$API/api/login" -H 'Content-Type: application/json' \
    -d "{\"email\":\"$1\",\"password\":\"$2\"}" | python3 -c 'import json,sys; print(json.load(sys.stdin)["token"])'
}

reseed
ADMIN_TOKEN=$(token admin@eshop.com 'Admin123!')
USER_TOKEN=$(token test@eshop.com 'Test1234!')
ADMIN_ORDER_ID=$(curl -s -X POST "$API/api/checkout" -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H 'Content-Type: application/json' -d '{"total_amount":30000000,"shipping_address":"Admin address"}' |
  python3 -c 'import json,sys; print(json.load(sys.stdin)["orderId"])')
echo "Admin order id: $ADMIN_ORDER_ID"

chmod 777 "$OUT"
# ZAP does not expand ${VAR} inside request headers, so fill the values into a temporary copy of the plan.
PLAN="$OUT/.plan_filled.yaml"
USER_TOKEN="$USER_TOKEN" ADMIN_ORDER_ID="$ADMIN_ORDER_ID" python3 -c \
  'import os,sys; t=open(sys.argv[1]).read(); [t:=t.replace("${%s}"%k, os.environ[k]) for k in ("USER_TOKEN","ADMIN_ORDER_ID")]; open(sys.argv[2],"w").write(t)' \
  "$HERE/a01_access_control.yaml" "$PLAN"
docker run --rm --network host -v "$HERE":/zap/wrk:rw -v "$OUT":/zap/wrk/out:rw "$ZAP_IMAGE" \
  zap.sh -cmd -autorun /zap/wrk/out/.plan_filled.yaml 2>&1 |
  sed -E 's/eyJ[A-Za-z0-9_.-]+/<JWT redacted>/g' | tee "$OUT/zap_a01_run.txt" || true
rm -f "$PLAN"

# Show the state change caused by STT 4 before cleaning up.
echo "--- role of test@eshop.com after the run:"
curl -s "$API/api/users/me" -H "Authorization: Bearer $USER_TOKEN" |
  python3 -c 'import json,sys; u=json.load(sys.stdin); print("role =", u["role"])' | tee -a "$OUT/zap_a01_run.txt"

reseed
echo "DB reseeded."
