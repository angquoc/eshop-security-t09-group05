// ZAP passive scan script — EShop A01 / API5 BFLA (STT 1, STT 2).
// Raises an alert when an admin-only function answers 2xx to a caller who is not an admin (or has no token).
// Admin-only functions come from the EShop spec (SEC-03) and the route list: every /api/admin/* route,
// and the write methods on /api/products and /api/categories.
// Owner: Hương (23120046).

var Base64 = Java.type("java.util.Base64");
var JString = Java.type("java.lang.String");

var ADMIN_ONLY = [
  { methods: null, path: /^\/api\/admin\// }, // null = any method
  { methods: ["POST", "PUT", "DELETE"], path: /^\/api\/products(\/\d+)?$/ },
  { methods: ["POST", "PUT", "DELETE"], path: /^\/api\/categories(\/\d+)?$/ },
];

function caller(msg) {
  var auth = msg.getRequestHeader().getHeader("Authorization");
  if (!auth || auth.indexOf("Bearer ") !== 0) return null;
  var parts = auth.substring(7).trim().split(".");
  if (parts.length < 2) return null;
  try {
    return JSON.parse(new JString(Base64.getUrlDecoder().decode(parts[1]), "UTF-8"));
  } catch (e) {
    return null;
  }
}

function adminOnly(method, path) {
  for (var i = 0; i < ADMIN_ONLY.length; i++) {
    var r = ADMIN_ONLY[i];
    if (r.path.test(path) && (r.methods === null || r.methods.indexOf(method) >= 0)) return true;
  }
  return false;
}

function scan(ps, msg, src) {
  var status = msg.getResponseHeader().getStatusCode();
  if (status < 200 || status > 299) return;

  var method = msg.getRequestHeader().getMethod();
  var path = String(msg.getRequestHeader().getURI().getPath());
  if (!adminOnly(method, path)) return;

  var who = caller(msg);
  if (who && who.role === "admin") return;

  ps.newAlert()
    .setRisk(3) // High
    .setConfidence(3) // High: the route list comes from the spec
    .setName("Admin function allowed for non-admin (EShop custom rule)")
    .setDescription(
      method + " " + path + " is admin-only (SEC-03), but it answered " + status + " to " +
        (who ? "user " + who.id + " (role " + who.role + ")" : "a request without a token") +
        " (OWASP API5:2023 BFLA, CWE-285)."
    )
    .setSolution("Add authenticateToken and a role check (requireAdmin) to every admin-only route.")
    .setEvidence(String(status))
    .setCweId(285)
    .setWascId(2)
    .raise();
}

function appliesToHistoryType(historyType) {
  return true;
}
