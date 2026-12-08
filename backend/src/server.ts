
import express from "express";
import cors from "cors";

import servicesRouter from "./routes/services";
import faqRoutes from "./routes/faqs";
import whyChooseUsRoutes from "./routes/whyChooseUs";
import salonHighlightsRouter from "./routes/salonHighlights";
import reviewsRouter from "./routes/reviews";
import heroesRouter from "./routes/heroes";
import serverless from "serverless-http";

const app = express();
const PORT = 4000;

const allowedOrigins = [
  "http://localhost:3000",
  "https://dx63pwapofc5z.cloudfront.net",
];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "Beauty website backend is running!",
  });
});

// Register API routes
app.use("/api/services", servicesRouter);
app.use("/api/faqs", faqRoutes);
app.use("/api/why-choose-us", whyChooseUsRoutes);
app.use("/api/salon-highlights", salonHighlightsRouter);
app.use("/api/reviews", reviewsRouter);
app.use("/api/heroes", heroesRouter);

export const handler = serverless(app);

if (require.main === module) {
  app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
}

export default app;
