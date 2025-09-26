import express from "express";

const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});