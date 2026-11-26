// ZAP passive scan script — EShop A10 Mishandling of Exceptional Conditions (outside A01).
// Raises an alert when a response shows a raw database error, e.g. the product search
// sends "<h1>Database Error</h1><p>SQLITE_ERROR: ...</p>" when the search text breaks the SQL.
// The message reveals the database engine and the query shape, which helps an attacker build an injection.
// Owner: Hương (23120046).

var PATTERNS = [/SQLITE_[A-Z_]+/, /<h1>Database Error<\/h1>/];

function scan(ps, msg, src) {
  var body = msg.getResponseBody().toString();
  for (var i = 0; i < PATTERNS.length; i++) {
    var m = body.match(PATTERNS[i]);
    if (!m) continue;

    ps.newAlert()
      .setRisk(2) // Medium
      .setConfidence(3) // High: the engine's own error text is in the body
      .setName("Database error message in response (EShop custom rule)")
      .setDescription(
        "The response shows a raw database error. It reveals the database engine and the query, " +
          "and confirms that the input reached the SQL statement (OWASP A10, CWE-209)."
      )
      .setSolution("Log the error on the server; return a generic message such as {\"error\":\"Search failed\"}.")
      .setEvidence(m[0])
      .setCweId(209)
      .setWascId(13)
      .raise();
    return;
  }
}

function appliesToHistoryType(historyType) {
  return true;
}
