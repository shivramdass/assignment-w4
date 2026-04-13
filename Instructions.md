# 📘 Week 4 – API Design & REST Correctness

## 🎯 Objective

Improve an existing API by applying proper REST design principles and making it production-ready.

---

## 🚀 Setup

Ensure:

```json
{
  "type": "module"
}
```

Run:

```bash
npm install express
node app.js
```

---

## 🧠 Tasks Overview

You must:

* Fix incorrect HTTP methods
* Add pagination
* Add filtering
* Use proper status codes
* Implement rate limiting

---

## 🔄 REST API Rules

| Action   | Method    |
| -------- | --------- |
| Get data | GET       |
| Create   | POST      |
| Update   | PUT/PATCH |
| Delete   | DELETE    |

---

## 📊 Pagination

Use query params:

```
/users?page=1&limit=10
```

Defaults:

* page = 1
* limit = 10

---

## 🔍 Filtering

Example:

```
/users?name=John
```

---

## 📡 Status Codes

| Case              | Code |
| ----------------- | ---- |
| Success           | 200  |
| Created           | 201  |
| Bad request       | 400  |
| Not found         | 404  |
| Too many requests | 429  |

---

## 🛡️ Rate Limiting

* Limit requests per IP
* Example: 5 requests per minute

---

## ⚠️ Rules

* Do not use request body for GET
* Use query params properly
* Keep API RESTful

---

## 🧪 Test Cases

* GET /users?page=1&limit=2
* GET /users?name=John
* DELETE /users/:id
* Exceed rate limit → expect 429

---

## 📤 Submission

* Push GitHub repo
* Ensure clean code

---

## 🎯 Outcome

You should understand:

* REST correctness
* API scalability basics
* Real-world API patterns
