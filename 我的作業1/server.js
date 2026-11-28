const express = require("express");

const app = express();

app.use(express.static("public"));
app.use(express.json());

const tasks = [
  { title: "完成作業", done: false },
];

app.get("/api/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const title = req.body && typeof req.body.title === "string" ? req.body.title : "";
  if (title.trim() === "") {
    return res.status(400).json({ message: "標題不可為空白" });
  }

  const newTask = { title, done: false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server running at http://localhost:${PORT}`);
});
