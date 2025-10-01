import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/healthz", (_, res) => res.status(200).send("ok"));

app.get("/issues", (_, res) => {
  res.json([{ id: "1", title: "Hello Cloud", status: "OPEN" }]);
});

const port = Number(process.env.PORT) || 8080;
app.listen(port, () => {
  console.log(`API listening on :${port}`);
});
