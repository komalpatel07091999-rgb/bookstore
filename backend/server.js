const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Bookstore Backend Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/books", (req, res) => {
  const books = [
    { id: 1, title: "Harry Potter", price: 500 },
    { id: 2, title: "Rich Dad Poor Dad", price: 350 },
    { id: 3, title: "Atomic Habits", price: 400 },
  ];

  res.json(books);
});
