
import express from "express";
import cors from "cors";
import servicesRouter from "./routes/services";

const app = express();
const PORT = 4000;

app.use(
  cors({
    origin: "http://localhost:3000",
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "Beauty website backend is running!",
  });
});

// Register the services API.
app.use("/api/services", servicesRouter);

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
