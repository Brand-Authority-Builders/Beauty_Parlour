
import { Router, Request, Response } from "express";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/db";

const router = Router();

interface Review {
  initials: string;
  name: string;
  text: string;
  rating: number;
}

interface ReviewsContent {
  heading: string;
  description: string;
  googleReviews: Review[];
  videoReviews: Review[];
}

interface ReviewsRow extends RowDataPacket {
  id: number;
  heading: string;
  description: string;
  googleReviews: string | Review[];
  videoReviews: string | Review[];
}

function parseReviews(value: string | Review[]): Review[] {
  const parsed: unknown = typeof value === "string" ? JSON.parse(value) : value;

  if (!Array.isArray(parsed)) {
    throw new Error("Invalid reviews JSON stored in MySQL");
  }

  return parsed as Review[];
}

function normalizeReviews(row: ReviewsRow): ReviewsContent {
  return {
    heading: row.heading,
    description: row.description,
    googleReviews: parseReviews(row.googleReviews),
    videoReviews: parseReviews(row.videoReviews),
  };
}

function isValidReviewsArray(value: unknown): value is Review[] {
  return (
    Array.isArray(value) &&
    value.every(
      (review) =>
        typeof review === "object" &&
        review !== null &&
        typeof review.initials === "string" &&
        typeof review.name === "string" &&
        typeof review.text === "string" &&
        typeof review.rating === "number" &&
        Number.isFinite(review.rating)
    )
  );
}

function isValidReviewsContent(
  value: unknown
): value is ReviewsContent {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const content = value as Record<string, unknown>;

  return (
    typeof content.heading === "string" &&
    content.heading.trim().length > 0 &&
    typeof content.description === "string" &&
    content.description.trim().length > 0 &&
    isValidReviewsArray(content.googleReviews) &&
    isValidReviewsArray(content.videoReviews)
  );
}

// GET /api/reviews
// Retrieve the shared reviews configuration.
router.get("/", async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.execute<ReviewsRow[]>(
      "SELECT * FROM reviews WHERE id = ? LIMIT 1",
      [1]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Reviews content not found",
      });
    }

    const data = normalizeReviews(rows[0]);

    console.log("[API] Serving reviews from MySQL");

    // Preserve the existing response format.
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("[API] Failed to fetch reviews:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch reviews",
    });
  }
});

// POST /api/reviews
// Create or replace the shared reviews configuration.
router.post("/", async (req: Request, res: Response) => {
  const content: unknown = req.body;

  if (!isValidReviewsContent(content)) {
    return res.status(400).json({
      success: false,
      message:
        "Invalid reviews content. Provide heading, description, googleReviews, and videoReviews.",
    });
  }

  try {
    await pool.execute<ResultSetHeader>(
      `INSERT INTO reviews (
        id,
        heading,
        description,
        googleReviews,
        videoReviews
      )
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        heading = VALUES(heading),
        description = VALUES(description),
        googleReviews = VALUES(googleReviews),
        videoReviews = VALUES(videoReviews)`,
      [
        1,
        content.heading.trim(),
        content.description.trim(),
        JSON.stringify(content.googleReviews),
        JSON.stringify(content.videoReviews),
      ]
    );

    return res.status(200).json({
      success: true,
      message: "Reviews content saved successfully",
      data: content,
    });
  } catch (error) {
    console.error("[API] Failed to save reviews:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save reviews",
    });
  }
});

// PUT /api/reviews
// Update the existing shared reviews configuration.
router.put("/", async (req: Request, res: Response) => {
  const content: unknown = req.body;

  if (!isValidReviewsContent(content)) {
    return res.status(400).json({
      success: false,
      message:
        "Invalid reviews content. Provide heading, description, googleReviews, and videoReviews.",
    });
  }

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `UPDATE reviews
       SET heading = ?,
           description = ?,
           googleReviews = ?,
           videoReviews = ?
       WHERE id = ?`,
      [
        content.heading.trim(),
        content.description.trim(),
        JSON.stringify(content.googleReviews),
        JSON.stringify(content.videoReviews),
        1,
      ]
    );

    if (result.affectedRows === 0) {
      const [rows] = await pool.execute<ReviewsRow[]>(
        "SELECT id FROM reviews WHERE id = ?",
        [1]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Reviews content not found. Use POST to create it.",
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: "Reviews content updated successfully",
      data: content,
    });
  } catch (error) {
    console.error("[API] Failed to update reviews:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update reviews",
    });
  }
});

// DELETE /api/reviews
// Delete the shared reviews configuration.
router.delete("/", async (_req: Request, res: Response) => {
  try {
    const [result] = await pool.execute<ResultSetHeader>(
      "DELETE FROM reviews WHERE id = ?",
      [1]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Reviews content not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Reviews content deleted successfully",
    });
  } catch (error) {
    console.error("[API] Failed to delete reviews:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete reviews",
    });
  }
});

export default router;
