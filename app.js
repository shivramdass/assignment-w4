import express from "express";

const app = express();
const PORT = 3000;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

app.use(express.json());

let users = [
  { id: 1, name: "John", email: "john@gmail.com" },
  { id: 2, name: "Jane", email: "jane@gmail.com" },
  { id: 3, name: "Alex", email: "alex@gmail.com" },
  { id: 4, name: "Nilesh", email: "nilesh@gmail.com" },
];

const requestLog = new Map();

app.use((req, res, next) => {
  const ip = req.ip;
  const currentTime = Date.now();
  const entry = requestLog.get(ip);

  if (!entry || currentTime - entry.startTime >= RATE_LIMIT_WINDOW_MS) {
    requestLog.set(ip, { count: 1, startTime: currentTime });
    return next();
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return res.status(429).json({ message: "Too many requests" });
  }

  entry.count += 1;
  next();
});

app.get("/users", (req, res) => {
  const { name } = req.query;
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);

  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1) {
    return res.status(400).json({
      message: "Query params page and limit must be positive integers",
    });
  }

  let filteredUsers = users;

  if (name) {
    filteredUsers = users.filter((user) =>
      user.name.toLowerCase().includes(String(name).toLowerCase())
    );
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  return res.status(200).json({
    page,
    limit,
    total: filteredUsers.length,
    data: filteredUsers.slice(startIndex, endIndex),
  });
});

app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Both name and email are required",
    });
  }

  const nextId = users.length ? Math.max(...users.map((user) => user.id)) + 1 : 1;
  const newUser = {
    id: nextId,
    name,
    email,
  };

  users.push(newUser);

  return res.status(201).json(newUser);
});

app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, email } = req.body;

  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "User id must be a number" });
  }

  if (!name || !email) {
    return res.status(400).json({
      message: "Both name and email are required",
    });
  }

  const user = users.find((item) => item.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = name;
  user.email = email;

  return res.status(200).json(user);
});

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "User id must be a number" });
  }

  const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(index, 1);

  return res.status(200).json({ message: "User deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
