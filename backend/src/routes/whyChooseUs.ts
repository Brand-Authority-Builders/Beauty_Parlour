
import { Router, Request, Response } from "express";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/db";

const router = Router();

const validPages = ["home", "facial", "makeup", "hair"] as const;

type Page = (typeof validPages)[number];
type ContentItem = Record<string, unknown>;

interface WhyChooseUs {
  page: Page;
  heading: string;
  description: string;
  defaultImage: string;
  defaultAlt: string;
  defaultVisualTitle: string;
  defaultVisualDescription: string;
  reasons: ContentItem[];
  benefits: ContentItem[];
}

interface WhyChooseUsRow extends RowDataPacket {
  page: string;
  heading: string;
  description: string;
  defaultImage: string;
  defaultAlt: string;
  defaultVisualTitle: string;
  defaultVisualDescription: string;
  reasons: unknown;
  benefits: unknown;
}

interface PageParams {
  page: string;
}

// Normalize and validate page names.
function normalizePage(value: unknown): Page | null {
  if (typeof value !== "string") {
    return null;
  }

  const page = value.trim().toLowerCase();

  return validPages.find((validPage) => validPage === page) ?? null;
}

// Validate non-empty strings.
function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

// Validate arrays containing objects.
function isContentItemArray(value: unknown): value is ContentItem[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item: unknown) =>
        typeof item === "object" &&
        item !== null &&
        !Array.isArray(item)
    )
  );
}

// Validate request body objects.
function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

// Parse JSON values returned by MySQL.
function parseJsonArray(value: unknown): ContentItem[] {
  let parsed: unknown = value;

  if (typeof value === "string") {
    try {
      parsed = JSON.parse(value);
    } catch {
      throw new Error("Invalid JSON in why_choose_us table");
    }
  }

  if (!isContentItemArray(parsed)) {
    throw new Error(
      "Expected a JSON array of objects in why_choose_us table"
    );
  }

  return parsed;
}

// Convert a MySQL row into the frontend response format.
function normalizeContent(row: WhyChooseUsRow): WhyChooseUs {
  const page = normalizePage(row.page);

  if (!page) {
    throw new Error("Invalid page value in why_choose_us table");
  }

  return {
    page,
    heading: row.heading,
    description: row.description,
    defaultImage: row.defaultImage,
    defaultAlt: row.defaultAlt,
    defaultVisualTitle: row.defaultVisualTitle,
    defaultVisualDescription: row.defaultVisualDescription,
    reasons: parseJsonArray(row.reasons),
    benefits: parseJsonArray(row.benefits),
  };
}

// GET /api/whyChooseUs
// Retrieve all page configurations.
router.get("/", async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.execute<WhyChooseUsRow[]>(
      "SELECT * FROM why_choose_us ORDER BY page"
    );

    const data = rows.map(normalizeContent);

    return res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    console.error(
      "[API] Failed to fetch Why Choose Us content:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch Why Choose Us content",
    });
  }
});

// GET /api/whyChooseUs/:page
// Retrieve content for one page.
router.get(
  "/:page",
  async (req: Request<PageParams>, res: Response) => {
    const page = normalizePage(req.params.page);

    if (!page) {
      return res.status(404).json({
        success: false,
        message:
          "Why Choose Us content not found. Valid pages: home, hair, facial, makeup",
      });
    }

    try {
      const [rows] = await pool.execute<WhyChooseUsRow[]>(
        "SELECT * FROM why_choose_us WHERE page = ? LIMIT 1",
        [page]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: `Why Choose Us content not found for "${page}"`,
        });
      }

      const content = normalizeContent(rows[0]);

      console.log(
        `[API] Serving Why Choose Us content from MySQL for "${page}"`
      );

      return res.status(200).json({
        success: true,
        data: content,
      });
    } catch (error) {
      console.error(
        `[API] Failed to fetch Why Choose Us content for "${page}":`,
        error
      );

      return res.status(500).json({
        success: false,
        message: "Failed to fetch Why Choose Us content",
      });
    }
  }
);

// POST /api/whyChooseUs
// Create or update a page configuration.
router.post("/", async (req: Request, res: Response) => {
  const body: unknown = req.body;

  if (!isRecord(body)) {
    return res.status(400).json({
      success: false,
      message: "A valid request body is required",
    });
  }

  const page = normalizePage(body.page);

  const heading = body.heading;
  const description = body.description;
  const defaultImage = body.defaultImage;
  const defaultAlt = body.defaultAlt;
  const defaultVisualTitle = body.defaultVisualTitle;
  const defaultVisualDescription = body.defaultVisualDescription;
  const reasons = body.reasons;
  const benefits = body.benefits;

  if (!page) {
    return res.status(400).json({
      success: false,
      message: "Page must be home, hair, facial, or makeup",
    });
  }

  // Validate every string separately so TypeScript narrows its type.
  if (
    !isNonEmptyString(heading) ||
    !isNonEmptyString(description) ||
    !isNonEmptyString(defaultImage) ||
    !isNonEmptyString(defaultAlt) ||
    !isNonEmptyString(defaultVisualTitle) ||
    !isNonEmptyString(defaultVisualDescription) ||
    !isContentItemArray(reasons) ||
    !isContentItemArray(benefits)
  ) {
    return res.status(400).json({
      success: false,
      message:
        "Invalid content. Provide all required text fields and valid reasons and benefits arrays.",
    });
  }

  try {
    await pool.execute<ResultSetHeader>(
      `INSERT INTO why_choose_us (
        page,
        heading,
        description,
        defaultImage,
        defaultAlt,
        defaultVisualTitle,
        defaultVisualDescription,
        reasons,
        benefits
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        heading = VALUES(heading),
        description = VALUES(description),
        defaultImage = VALUES(defaultImage),
        defaultAlt = VALUES(defaultAlt),
        defaultVisualTitle = VALUES(defaultVisualTitle),
        defaultVisualDescription = VALUES(defaultVisualDescription),
        reasons = VALUES(reasons),
        benefits = VALUES(benefits)`,
      [
        page,
        heading.trim(),
        description.trim(),
        defaultImage.trim(),
        defaultAlt.trim(),
        defaultVisualTitle.trim(),
        defaultVisualDescription.trim(),
        JSON.stringify(reasons),
        JSON.stringify(benefits),
      ]
    );

    const [rows] = await pool.execute<WhyChooseUsRow[]>(
      "SELECT * FROM why_choose_us WHERE page = ? LIMIT 1",
      [page]
    );

    if (rows.length === 0) {
      throw new Error("Saved content could not be retrieved");
    }

    return res.status(200).json({
      success: true,
      message: "Why Choose Us content saved successfully",
      data: normalizeContent(rows[0]),
    });
  } catch (error) {
    console.error(
      "[API] Failed to save Why Choose Us content:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to save Why Choose Us content",
    });
  }
});

// DELETE /api/whyChooseUs/:page
// Delete one page configuration.
router.delete(
  "/:page",
  async (req: Request<PageParams>, res: Response) => {
    const page = normalizePage(req.params.page);

    if (!page) {
      return res.status(400).json({
        success: false,
        message: "Page must be home, hair, facial, or makeup",
      });
    }

    try {
      const [result] = await pool.execute<ResultSetHeader>(
        "DELETE FROM why_choose_us WHERE page = ?",
        [page]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: `No Why Choose Us content found for "${page}"`,
        });
      }

      return res.status(200).json({
        success: true,
        message: `Why Choose Us content for "${page}" deleted successfully`,
      });
    } catch (error) {
      console.error(
        `[API] Failed to delete Why Choose Us content for "${page}":`,
        error
      );

      return res.status(500).json({
        success: false,
        message: "Failed to delete Why Choose Us content",
      });
    }
  }
);

export default router;
