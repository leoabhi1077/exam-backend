import express from "express";
import cors from "cors";
import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

//server.js code
// MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) console.log("MySQL Connection Failed:", err);
  else console.log("MySQL Connected Successfully");
});

// API to Submit Exam
app.post("/submit", (req, res) => {
  const { name, answers } = req.body;

  const query =
    "INSERT INTO submissions (name, answers) VALUES (?, ?)";

  db.query(query, [name, JSON.stringify(answers)], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Submission Failed" });
    }

    res.json({
      message: "Exam Submitted Successfully!",
      bookingId: result.insertId,
    });
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));
