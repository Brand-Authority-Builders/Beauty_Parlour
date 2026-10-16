
import express from "express";
import cors from "cors";
import servicesRouter from "./routes/services";
import faqRoutes from "./routes/faqs";
import whyChooseUsRoutes from "./routes/whyChooseUs";
import salonHighlightsRouter from "./routes/salonHighlights";
import reviewsRouter from "./routes/reviews";
import heroesRouter from "./routes/heroes";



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
app.use("/api/faqs", faqRoutes);
app.use("/api/why-choose-us", whyChooseUsRoutes);
app.use("/api/salon-highlights", salonHighlightsRouter);
app.use("/api/reviews", reviewsRouter);
app.use("/api/heroes", heroesRouter);

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});





