import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email && password) {
    res.json({
      message: "Login Success",
    });
  } else {
    res.json({
      message: "Invalid Data",
    });
  }
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});