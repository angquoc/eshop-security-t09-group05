"""Chạy file ca kiểm do skill viet-poc viết. Chỉ gửi tới localhost, chỉ dùng thư viện chuẩn.

  python chay_poc.py poc/FR-09.json [--cau-hinh poc/cau_hinh.json] [--cho-phep-doi-du-lieu]

Mã thoát: 0 mọi ca đạt, 1 có ca không đạt, 2 không kết luận được.
"""
import argparse
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

MISSING = object()


def call(base, method, path, body, token):
    if not path.startswith("/") or path.startswith("//"):
        raise ValueError(f"path phải bắt đầu bằng một dấu /: {path}")
    headers = {"Content-Type": "application/json"}
    if token:
        headers["Authorization"] = "Bearer " + token
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(base + path, method=method, data=data, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            status, raw = r.status, r.read()
    except urllib.error.HTTPError as e:
        status, raw = e.code, e.read()
    try:
        return status, json.loads(raw)
    except ValueError:
        return status, raw.decode("utf-8", "replace")


def get(obj, dotted):
    if dotted == ".":
        return obj
    for k in dotted.split("."):
        if isinstance(obj, list) and k.isdigit() and int(k) < len(obj):
            obj = obj[int(k)]
        elif isinstance(obj, dict) and k in obj:
            obj = obj[k]
        else:
            return MISSING
    return obj


def same(a, b):
    return a is not MISSING and a == b and isinstance(a, bool) == isinstance(b, bool)


def show(v):
    if v is MISSING:
        return "không có"
    s = json.dumps(v, ensure_ascii=False)
    return s if len(s) <= 80 else s[:80] + "..."


def fill(value, saved):
    if isinstance(value, dict):
        return {k: fill(v, saved) for k, v in value.items()}
    if isinstance(value, list):
        return [fill(v, saved) for v in value]
    if isinstance(value, str):
        whole = re.fullmatch(r"\{(\w+)\}", value)
        if whole:
            return saved[whole[1]]
        return re.sub(r"\{(\w+)\}", lambda m: str(saved[m[1]]), value)
    return value


def check(expect, status, body):
    bad = []
    if "status" in expect and status not in expect["status"]:
        bad.append(f"status mong {'/'.join(map(str, expect['status']))}, thực tế {status}")
    for k, v in expect.get("json", {}).items():
        got = get(body, k)
        if not same(got, v):
            bad.append(f"{k} mong {show(v)}, thực tế {show(got)}")
    for k, v in expect.get("json_khac", {}).items():
        got = get(body, k)
        if got is MISSING:
            bad.append(f"{k} không có trong response")
        elif same(got, v):
            bad.append(f"{k} phải khác {show(v)}")
    return bad


def run_case(case, base, token_of):
    saved, checked, last = {}, 0, ""
    for step in case["buoc"]:
        try:
            path, body = fill(step["path"], saved), fill(step.get("body"), saved)
        except KeyError as e:
            return "KHÔNG KẾT LUẬN", f"thiếu giá trị đã lưu {e}"
        status, resp = call(base, step["method"], path, body, token_of(step.get("vai")))
        last = f"HTTP {status}"
        if step.get("tu_choi_la_dat") and 400 <= status < 500:
            return "ĐẠT", f"server từ chối ({last})"
        expect = step.get("mong_doi")
        if expect:
            bad = check(expect, status, resp)
            if bad and step.get("chuan_bi"):
                return "KHÔNG KẾT LUẬN", "bước chuẩn bị không có tác dụng: " + "; ".join(bad)
            checked += not step.get("chuan_bi")
            if bad:
                note = resp.get("error") if isinstance(resp, dict) else None
                return "KHÔNG ĐẠT", "; ".join(bad) + (f' ("{note}")' if note else "")
        elif status >= 400:
            return "KHÔNG KẾT LUẬN", f"bước chuẩn bị {step['method']} {path} trả {last}"
        for name, field in step.get("luu", {}).items():
            v = get(resp, field)
            if v is MISSING:
                return "KHÔNG KẾT LUẬN", f"không thấy {field} để lưu"
            saved[name] = v
    return ("ĐẠT", last) if checked else ("KHÔNG KẾT LUẬN", "ca không có mong_doi")


def main():
    if not sys.stdout.isatty():
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("file")
    ap.add_argument("--cau-hinh", default="poc/cau_hinh.json")
    ap.add_argument("--cho-phep-doi-du-lieu", action="store_true")
    a = ap.parse_args()
    cfg = json.loads(Path(a.cau_hinh).read_text(encoding="utf-8"))
    spec = json.loads(Path(a.file).read_text(encoding="utf-8"))
    base = cfg["dia_chi"].rstrip("/")
    if urllib.parse.urlsplit(base).hostname not in ("localhost", "127.0.0.1"):
        sys.exit("Chỉ chạy trên localhost.")
    tokens = {}

    def token_of(role):
        if role is None:
            return None
        if role not in tokens:
            status, resp = call(base, "POST", cfg["dang_nhap"]["path"], cfg["tai_khoan"][role], None)
            token = get(resp, cfg["dang_nhap"]["truong_token"])
            if status != 200 or token is MISSING:
                raise RuntimeError(f"đăng nhập vai {role} không được (HTTP {status})")
            tokens[role] = token
        return tokens[role]

    print(f"{spec['yeu_cau']} trên {base}\n")
    count = {"ĐẠT": 0, "KHÔNG ĐẠT": 0, "KHÔNG KẾT LUẬN": 0}
    control_ok, controls, skipped = True, 0, 0
    for c in spec["ca"]:
        if c.get("doi_du_lieu") and not a.cho_phep_doi_du_lieu:
            skipped += 1
            print(f"BỎ QUA          {c['ma']}: {c['quy_tac']}\n                cần --cho-phep-doi-du-lieu")
            continue
        try:
            result, why = run_case(c, base, token_of)
        except (urllib.error.URLError, OSError, RuntimeError, ValueError, KeyError) as e:
            result, why = "KHÔNG KẾT LUẬN", str(e)
        if c["loai"] == "doi_chung":
            controls += 1
            control_ok = control_ok and result == "ĐẠT"
        count[result] += 1
        kind = " [đối chứng]" if c["loai"] == "doi_chung" else ""
        print(f"{result:<15} {c['ma']}{kind}: {c['quy_tac']}\n                {why}")
    print("\n" + ", ".join(f"{v} {k.lower()}" for k, v in count.items()) + (f", {skipped} bỏ qua" if skipped else ""))
    if not controls or not control_ok:
        print("Ca đối chứng không đạt hoặc không có: Kết quả chưa đáng tin.")
        sys.exit(2)
    if count["KHÔNG ĐẠT"]:
        print("KHÔNG ĐẠT nghĩa là code lệch yêu cầu.")
        sys.exit(1)
    sys.exit(2 if count["KHÔNG KẾT LUẬN"] else 0)


main()
