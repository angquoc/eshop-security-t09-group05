# Input: 13 Semgrep findings on EShop (for AI triage)

Source: Semgrep 1.180.0 (Docker, not logged in), 13 registry rulesets, run 22/10/2026 on `eshop-sut/backend`, `eshop-sut/frontend-web`, `eshop-sut/frontend-admin`. Duplicates (same rule + same location) merged; the rulesets that reported each finding are listed.
Semgrep's JSON gave `"requires login"` instead of the code snippet, so the code below was copied from the EShop source with real line numbers (context around the reported lines).

## F1

- **Rule:** `ajinabraham.njsscan.jwt.jwt_hardcoded.hardcoded_jwt_secret`
- **Rulesets:** nodejsscan
- **Severity:** ERROR
- **Location:** `backend/server.js:5–66`
- **Message:** Hardcoded JWT secret was found. Store it properly in an environment variable.

```js
   3 | const bodyParser = require("body-parser");
   4 | const db = require("./database");
   5 | const jwt = require("jsonwebtoken");
   6 | 
   7 | const app = express();
   8 | const PORT = 3000;
     | ...
  64 |     }
  65 |   });
  66 | });
```

## F2

- **Rule:** `ajinabraham.njsscan.jwt.jwt_hardcoded.hardcoded_jwt_secret`
- **Rulesets:** nodejsscan
- **Severity:** ERROR
- **Location:** `backend/server.js:5–110`
- **Message:** Hardcoded JWT secret was found. Store it properly in an environment variable.

```js
   3 | const bodyParser = require("body-parser");
   4 | const db = require("./database");
   5 | const jwt = require("jsonwebtoken");
   6 | 
   7 | const app = express();
   8 | const PORT = 3000;
     | ...
 108 |     next();
 109 |   });
 110 | };
```

## F3

- **Rule:** `javascript.express.security.audit.express-check-csurf-middleware-usage.express-check-csurf-middleware-usage`
- **Rulesets:** default
- **Severity:** INFO
- **Location:** `backend/server.js:7`
- **Message:** A CSRF middleware was not detected in your express application. Ensure you are either using one such as `csurf` or `csrf` (see rule references) and/or you are properly doing CSRF validation in your routes with a token or cookies.

```js
   4 | const db = require("./database");
   5 | const jwt = require("jsonwebtoken");
   6 | 
   7 | const app = express();
   8 | const PORT = 3000;
   9 | const SECRET_KEY = "super_secret_key_that_should_not_be_here";
  10 | 
```

## F4

- **Rule:** `ajinabraham.njsscan.generic.hardcoded_secrets.node_secret`
- **Rulesets:** nodejsscan
- **Severity:** ERROR
- **Location:** `backend/server.js:9`
- **Message:** A hardcoded secret is identified. Store it properly in an environment variable.

```js
   6 | 
   7 | const app = express();
   8 | const PORT = 3000;
   9 | const SECRET_KEY = "super_secret_key_that_should_not_be_here";
  10 | 
  11 | app.use(cors());
  12 | app.use(bodyParser.json());
```

## F5

- **Rule:** `ajinabraham.njsscan.crypto.timing_attack_node.node_timing_attack`
- **Rulesets:** nodejsscan
- **Severity:** WARNING
- **Location:** `backend/server.js:46–64`
- **Message:** String comparisons using '===', '!==', '!=' and '==' is vulnerable to timing attacks. A timing attack allows the attacker to learn potentially sensitive information by, for example, measuring how long it takes for the application to respond to a request. More info: https://nodejs.org/en/learn/getting-started/security-best-practices#information-exposure-through-timing-attacks-cwe-208

```js
  44 |     }
  45 | 
  46 |     if (user.password === password) {
  47 |       db.run(
  48 |         "UPDATE users SET login_attempts = 0, locked_until = NULL WHERE id = ?",
  49 |         [user.id],
     | ...
  62 |       );
  63 |       res.status(401).json({ error: "Invalid email or password" });
  64 |     }
```

## F6

- **Rule:** `javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret`
- **Rulesets:** default, expressjs, javascript, jwt, owasp-top-ten, secrets, security-audit
- **Severity:** WARNING
- **Location:** `backend/server.js:51`
- **Message:** A hard-coded credential was detected. It is not recommended to store credentials in source-code, as this risks secrets being leaked and used by either an internal or external malicious adversary. It is recommended to use environment variables to securely provide credentials or retrieve credentials from a secure vault or HSM (Hardware Security Module).

```js
  48 |         "UPDATE users SET login_attempts = 0, locked_until = NULL WHERE id = ?",
  49 |         [user.id],
  50 |       );
  51 |       const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY);
  52 |       res.json({ message: "Login successful", token, user });
  53 |     } else {
  54 |       const newAttempts = user.login_attempts + 2;
```

## F7

- **Rule:** `ajinabraham.njsscan.crypto.crypto_node.node_insecure_random_generator`
- **Rulesets:** nodejsscan
- **Severity:** WARNING
- **Location:** `backend/server.js:72`
- **Message:** crypto.pseudoRandomBytes()/Math.random() is a cryptographically weak random number generator.

```js
  69 |   const { email } = req.body;
  70 |   db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
  71 |     if (!user) return res.status(404).json({ error: "User not found" });
  72 |     const resetToken = Math.floor(1000 + Math.random() * 9000).toString();
  73 |     db.run(
  74 |       "UPDATE users SET reset_token = ? WHERE id = ?",
  75 |       [resetToken, user.id],
```

## F8

- **Rule:** `ajinabraham.njsscan.crypto.timing_attack_node.node_timing_attack`
- **Rulesets:** nodejsscan
- **Severity:** WARNING
- **Location:** `backend/server.js:103`
- **Message:** String comparisons using '===', '!==', '!=' and '==' is vulnerable to timing attacks. A timing attack allows the attacker to learn potentially sensitive information by, for example, measuring how long it takes for the application to respond to a request. More info: https://nodejs.org/en/learn/getting-started/security-best-practices#information-exposure-through-timing-attacks-cwe-208

```js
 100 | const authenticateToken = (req, res, next) => {
 101 |   const authHeader = req.headers["authorization"];
 102 |   const token = authHeader && authHeader.split(" ")[1];
 103 |   if (token == null) return res.status(401).json({ error: "Unauthorized" });
 104 | 
 105 |   jwt.verify(token, SECRET_KEY, (err, user) => {
 106 |     if (err) return res.status(403).json({ error: "Forbidden" });
```

## F9

- **Rule:** `javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret`
- **Rulesets:** default, expressjs, javascript, jwt, owasp-top-ten, secrets, security-audit
- **Severity:** WARNING
- **Location:** `backend/server.js:105`
- **Message:** A hard-coded credential was detected. It is not recommended to store credentials in source-code, as this risks secrets being leaked and used by either an internal or external malicious adversary. It is recommended to use environment variables to securely provide credentials or retrieve credentials from a secure vault or HSM (Hardware Security Module).

```js
 102 |   const token = authHeader && authHeader.split(" ")[1];
 103 |   if (token == null) return res.status(401).json({ error: "Unauthorized" });
 104 | 
 105 |   jwt.verify(token, SECRET_KEY, (err, user) => {
 106 |     if (err) return res.status(403).json({ error: "Forbidden" });
 107 |     req.user = user;
 108 |     next();
```

## F10

- **Rule:** `javascript.express.security.injection.tainted-sql-string.tainted-sql-string`
- **Rulesets:** expressjs
- **Severity:** ERROR
- **Location:** `backend/server.js:144`
- **Message:** Detected user input used to manually construct a SQL string. This is usually bad practice because manual construction could accidentally result in a SQL injection. An attacker could use a SQL injection to steal or modify contents of the database. Instead, use a parameterized query which is available by default in most database engines. Alternatively, consider using an object-relational mapper (ORM) such as Sequelize which will protect your queries.

```js
 141 | app.get("/api/products", (req, res) => {
 142 |   const searchQuery = req.query.search;
 143 |   if (searchQuery) {
 144 |     const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
 145 |     db.all(query, [], (err, rows) => {
 146 |       if (err)
 147 |         return res
```

## F11

- **Rule:** `ajinabraham.njsscan.jwt.jwt_hardcoded.hardcoded_jwt_secret`
- **Rulesets:** nodejsscan
- **Severity:** ERROR
- **Location:** `backend/test_profile.js:2–4`
- **Message:** Hardcoded JWT secret was found. Store it properly in an environment variable.

```js
   1 | const axios = require('axios');
   2 | const jwt = require('jsonwebtoken');
   3 | 
   4 | const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');
   5 | console.log("Token:", token);
   6 | axios.get('http://localhost:3000/api/users/me', { headers: { Authorization: 'Bearer ' + token }})
   7 | .then(res => console.log("Profile ok:", res.data))
```

## F12

- **Rule:** `javascript.jsonwebtoken.security.jwt-hardcode.hardcoded-jwt-secret`
- **Rulesets:** default, expressjs, javascript, jwt, owasp-top-ten, secrets, security-audit
- **Severity:** WARNING
- **Location:** `backend/test_profile.js:4`
- **Message:** A hard-coded credential was detected. It is not recommended to store credentials in source-code, as this risks secrets being leaked and used by either an internal or external malicious adversary. It is recommended to use environment variables to securely provide credentials or retrieve credentials from a secure vault or HSM (Hardware Security Module).

```js
   1 | const axios = require('axios');
   2 | const jwt = require('jsonwebtoken');
   3 | 
   4 | const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');
   5 | console.log("Token:", token);
   6 | axios.get('http://localhost:3000/api/users/me', { headers: { Authorization: 'Bearer ' + token }})
   7 | .then(res => console.log("Profile ok:", res.data))
```

## F13

- **Rule:** `problem-based-packs.insecure-transport.js-node.rest-http-client-support.rest-http-client-support`
- **Rulesets:** default, insecure-transport
- **Severity:** WARNING
- **Location:** `backend/test_profile.js:6`
- **Message:** Checks for requests to http (unencrypted) sites using some of node js's most popular REST/HTTP libraries, including node-rest-client, axios, and got.

```js
   3 | 
   4 | const token = jwt.sign({ id: 2, role: 'user' }, 'super_secret_key_that_should_not_be_here');
   5 | console.log("Token:", token);
   6 | axios.get('http://localhost:3000/api/users/me', { headers: { Authorization: 'Bearer ' + token }})
   7 | .then(res => console.log("Profile ok:", res.data))
   8 | .catch(err => console.log("Lỗi:", err.message));
   9 | 
```
