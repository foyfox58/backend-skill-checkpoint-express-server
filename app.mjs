import express from "express";
import answerRoutes from "./routes/answerRoutes.mjs";
import questionRoutes from "./routes/questionRoutes.mjs";

const app = express();
const port = 4000;

app.use(express.json());

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

app.use(express.json());

app.use("/questions", questionRoutes);
app.use("/questions", answerRoutes);


app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
