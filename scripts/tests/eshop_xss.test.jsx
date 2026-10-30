// Test fixtures for the XSS rule in semgrep_eshop_rules.yaml.
// Run (one target file per call; see scripts/tests/README.md):
//   semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_rules.test.js
//   semgrep --test --config scripts/semgrep_eshop_rules.yaml scripts/tests/eshop_xss.test.jsx
// `ruleid:` = line MUST be flagged; `ok:` = line must NOT be flagged.
// A non-constant __html is the dangerous case; a constant string is safe
// (excluded by the rule's pattern-not), proving the rule is not just a grep.

function Demo(user, search) {
  // ruleid: eshop-xss-dangerously-set-innerhtml
  const fromUser = <span dangerouslySetInnerHTML={{ __html: user.name }} />;

  // ruleid: eshop-xss-dangerously-set-innerhtml
  const fromSearch = <div dangerouslySetInnerHTML={{ __html: search }} />;

  // ok: eshop-xss-dangerously-set-innerhtml
  const constant = <span dangerouslySetInnerHTML={{ __html: "static safe text" }} />;

  return [fromUser, fromSearch, constant];
}

export default Demo;
