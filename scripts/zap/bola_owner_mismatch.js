// ZAP passive scan script — EShop A01 / API1 BOLA (STT 3).
// Raises an alert when a 2xx JSON response returns an object whose "user_id" is not the caller's id.
// The caller is read from the JWT in the request (EShop puts { id, role } in the payload; reading it needs no key).
// Admins may see every user's objects, so their requests are skipped. No token + an owned object = alert too.
// No expected codes needed: the rule judges every request that goes through ZAP (browsing, Fuzzer, plan).
// Owner: Hương (23120046).

var Base64 = Java.type("java.util.Base64");
var JString = Java.type("java.lang.String");

// Returns { id, role } from "Authorization: Bearer <jwt>", or null when there is no readable token.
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

function scan(ps, msg, src) {
  var status = msg.getResponseHeader().getStatusCode();
  if (status < 200 || status > 299) return;
  var contentType = msg.getResponseHeader().getHeader("Content-Type");
  if (!contentType || contentType.indexOf("json") < 0) return;

  var data;
  try {
    data = JSON.parse(msg.getResponseBody().toString());
  } catch (e) {
    return;
  }
  var items = Array.isArray(data) ? data : [data];

  var who = caller(msg);
  if (who && who.role === "admin") return;

  for (var i = 0; i < items.length; i++) {
    var owner = items[i] && items[i].user_id;
    if (owner === undefined || owner === null) continue;
    if (who && String(owner) === String(who.id)) continue;

    ps.newAlert()
      .setRisk(3) // High
      .setConfidence(2) // Medium: assumes "user_id" names the owner of the object
      .setName("Object of another user returned (EShop custom rule)")
      .setDescription(
        "The response returns an object owned by user " + owner + ", but the request was sent " +
          (who ? "by user " + who.id + " (role " + who.role + ")" : "without a token") +
          ". The server does not check object ownership (OWASP API1:2023 BOLA, CWE-639)."
      )
      .setSolution("Filter by the caller: WHERE id = ? AND user_id = ? (or return 404).")
      .setEvidence('"user_id":' + owner)
      .setCweId(639)
      .setWascId(2)
      .raise();
    return; // one alert per response is enough
  }
}

function appliesToHistoryType(historyType) {
  return true;
}
