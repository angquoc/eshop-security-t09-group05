// ZAP passive scan script — EShop A01 / API3 BOPLA, read side (STT 5).
// Raises an alert when a JSON response exposes a credential property:
//   "password"     the user's password (EShop stores it in plain text)
//   "reset_token"  whoever reads it can reset the user's password
// The key alone is the finding: the client must never receive these columns, even when the value is null.
// Owner: Hương (23120046).

var FIELDS = [
  { key: "password", name: "Password field exposed in API response (EShop custom rule)" },
  { key: "reset_token", name: "Reset token field exposed in API response (EShop custom rule)" },
];

function scan(ps, msg, src) {
  var contentType = msg.getResponseHeader().getHeader("Content-Type");
  if (!contentType || contentType.indexOf("json") < 0) return;

  var body = msg.getResponseBody().toString();
  for (var i = 0; i < FIELDS.length; i++) {
    var f = FIELDS[i];
    if (!new RegExp('"' + f.key + '"\\s*:').test(body)) continue;

    ps.newAlert()
      .setRisk(3) // High
      .setConfidence(3) // High: the property is literally in the body
      .setName(f.name)
      .setDescription(
        "The JSON response contains a '" + f.key + "' property. User objects should be " +
          "serialised with an allow-list of safe fields (OWASP API3:2023 BOPLA, CWE-200)."
      )
      .setSolution("Select only the needed columns (no SELECT *) or strip '" + f.key + "' before res.json().")
      .setEvidence('"' + f.key + '"')
      .setCweId(200)
      .setWascId(13)
      .raise();
  }
}

// Apply to every message type, including requests sent by the Automation Framework requestor job.
function appliesToHistoryType(historyType) {
  return true;
}
