
import { Router, Request, Response } from "express";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/db";

const router = Router();

const validPages = ["home", "hair", "facial", "makeup"] as const;
type HeroPage = (typeof validPages)[number];

interface Hero {
  page: HeroPage;
  headingLines: string[];
  description: string[];
  imageUrl: string;
  rating: string;
  reviewCount: string;
  reviewerInitials: string[];
}

interface HeroRow extends RowDataPacket {
  page: HeroPage;
  headingLines: string[] | string;
  description: string[] | string;
  imageUrl: string;
  rating: string;
  reviewCount: string;
  reviewerInitials: string[] | string;
}

function isValidPage(page: string): page is HeroPage {
  return validPages.includes(page as HeroPage);
}

function parseJsonArray(value: string[] | string): string[] {
  if (Array.isArray(value)) {
    return value;
  }

  const parsed: unknown = JSON.parse(value);

  if (!Array.isArray(parsed)) {
    throw new Error("Expected a JSON array in heroes table");
  }

  return parsed as string[];
}

function normalizeHero(row: HeroRow): Hero {
  return {
    page: row.page,
    headingLines: parseJsonArray(row.headingLines),
    description: parseJsonArray(row.description),
    imageUrl: row.imageUrl,
    rating: row.rating,
    reviewCount: row.reviewCount,
    reviewerInitials: parseJsonArray(row.reviewerInitials),
  };
}

// GET /api/heroes
// Get all hero configurations
router.get("/", async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.execute<HeroRow[]>(
      "SELECT * FROM heroes ORDER BY page"
    );

    const data = rows.map(normalizeHero);

    return res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    console.error("[API] Failed to fetch heroes:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch hero content",
    });
  }
});

// GET /api/heroes/:page
// Get hero configuration for one page
router.get("/:page", async (req: Request, res: Response) => {
  const pageParam = req.params.page;

  if (typeof pageParam !== "string") {
    return res.status(400).json({
      success: false,
      message: "Invalid page parameter",
    });
  }

  const page = pageParam.toLowerCase();

  if (!isValidPage(page)) {
    return res.status(404).json({
      success: false,
      message: "Hero content not found for this page",
    });
  }

  try {
    const [rows] = await pool.execute<HeroRow[]>(
      "SELECT * FROM heroes WHERE page = ? LIMIT 1",
      [page]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Hero content not found for this page",
      });
    }

    const data = normalizeHero(rows[0]);

    console.log(`[API] Serving hero content from MySQL for "${page}"`);

    // Preserve the existing response format for Next.js.
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(`[API] Failed to fetch hero for "${page}":`, error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch hero content",
    });
  }
});

// POST /api/heroes
// Create or update a page's hero configuration
router.post("/", async (req: Request, res: Response) => {
  const body = req.body as Partial<Hero> | undefined;

  if (!body || typeof body !== "object") {
    return res.status(400).json({
      success: false,
      message: "A valid hero request body is required",
    });
  }

  const {
    page,
    headingLines,
    description,
    imageUrl,
    rating,
    reviewCount,
    reviewerInitials,
  } = body;

  if (typeof page !== "string" || !isValidPage(page.toLowerCase())) {
    return res.status(400).json({
      success: false,
      message: "Page must be home, hair, facial, or makeup",
    });
  }

  const normalizedPage = page.toLowerCase() as HeroPage;

  if (
    !Array.isArray(headingLines) ||
    headingLines.length === 0 ||
    !headingLines.every((item) => typeof item === "string" && item.trim()) ||
    !Array.isArray(description) ||
    !description.every((item) => typeof item === "string" && item.trim()) ||
    typeof imageUrl !== "string" ||
    !imageUrl.trim() ||
    typeof rating !== "string" ||
    !rating.trim() ||
    typeof reviewCount !== "string" ||
    !reviewCount.trim() ||
    !Array.isArray(reviewerInitials) ||
    !reviewerInitials.every(
      (item) => typeof item === "string" && item.trim()
    )
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid hero data. Check all required fields and arrays.",
    });
  }

  try {
    await pool.execute<ResultSetHeader>(
      `INSERT INTO heroes (
        page,
        headingLines,
        description,
        imageUrl,
        rating,
        reviewCount,
        reviewerInitials
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        headingLines = VALUES(headingLines),
        description = VALUES(description),
        imageUrl = VALUES(imageUrl),
        rating = VALUES(rating),
        reviewCount = VALUES(reviewCount),
        reviewerInitials = VALUES(reviewerInitials)`,
      [
        normalizedPage,
        JSON.stringify(headingLines),
        JSON.stringify(description),
        imageUrl.trim(),
        rating.trim(),
        reviewCount.trim(),
        JSON.stringify(reviewerInitials),
      ]
    );

    const [rows] = await pool.execute<HeroRow[]>(
      "SELECT * FROM heroes WHERE page = ? LIMIT 1",
      [normalizedPage]
    );

    return res.status(200).json({
      success: true,
      message: "Hero content saved successfully",
      data: normalizeHero(rows[0]),
    });
  } catch (error) {
    console.error("[API] Failed to save hero:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save hero content",
    });
  }
});

// DELETE /api/heroes/:page
// Delete the hero configuration for one page
router.delete("/:page", async (req: Request, res: Response) => {
  const pageParam = req.params.page;

  if (typeof pageParam !== "string") {
    return res.status(400).json({
      success: false,
      message: "Invalid page parameter",
    });
  }

  const page = pageParam.toLowerCase();

  if (!isValidPage(page)) {
    return res.status(400).json({
      success: false,
      message: "Page must be home, hair, facial, or makeup",
    });
  }

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      "DELETE FROM heroes WHERE page = ?",
      [page]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: `No hero content found for "${page}"`,
      });
    }

    return res.status(200).json({
      success: true,
      message: `Hero content for "${page}" deleted successfully`,
    });
  } catch (error) {
    console.error(`[API] Failed to delete hero for "${page}":`, error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete hero content",
    });
  }
});

export default router;
