// ZAP passive scan script — EShop A01 / API3 BOPLA (STT 5).
// Raises an alert when a JSON response exposes a "password" property.
// Owner: Hương (23120046).

function scan(ps, msg, src) {
  var contentType = msg.getResponseHeader().getHeader("Content-Type");
  if (!contentType || contentType.indexOf("json") < 0) return;

  var body = msg.getResponseBody().toString();
  var match = body.match(/"password"\s*:\s*"[^"]*"/);
  if (!match) return;

  ps.newAlert()
    .setRisk(3) // High
    .setConfidence(3) // High: the property is literally in the body
    .setName("Password field exposed in API response (EShop custom rule)")
    .setDescription(
      "The JSON response contains a 'password' property. User objects should be " +
        "serialised with an allow-list of safe fields (OWASP API3:2023 BOPLA, CWE-200)."
    )
    .setSolution("Select only the needed columns (no SELECT *) or strip 'password' before res.json().")
    .setEvidence('"password"')
    .setCweId(200)
    .setWascId(13)
    .raise();
}

// Apply to every message type, including requests sent by the Automation Framework requestor job.
function appliesToHistoryType(historyType) {
  return true;
}
