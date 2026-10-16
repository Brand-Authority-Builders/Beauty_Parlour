
import { Router, Request, Response } from "express";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/db";

const router = Router();

const validPages = ["home", "facial", "makeup", "hair"] as const;

type FAQPage = (typeof validPages)[number];

interface FAQ {
  question: string;
  answer: string;
}

interface FAQCategory {
  id: string;
  label: string;
  faqs: FAQ[];
}

interface FAQContent {
  description: string;
  categories: FAQCategory[];
}

interface FAQRow extends RowDataPacket {
  page: FAQPage;
  description: string;
  categories: string | FAQCategory[];
}

function parseCategories(
  value: string | FAQCategory[]
): FAQCategory[] {
  const parsed: unknown =
    typeof value === "string" ? JSON.parse(value) : value;

  if (!Array.isArray(parsed)) {
    throw new Error("Invalid FAQ categories stored in MySQL");
  }

  return parsed as FAQCategory[];
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidFAQ(value: unknown): value is FAQ {
  if (!isObject(value)) return false;

  return (
    typeof value.question === "string" &&
    value.question.trim().length > 0 &&
    typeof value.answer === "string" &&
    value.answer.trim().length > 0
  );
}

function isValidCategory(value: unknown): value is FAQCategory {
  if (!isObject(value)) return false;

  return (
    typeof value.id === "string" &&
    value.id.trim().length > 0 &&
    typeof value.label === "string" &&
    value.label.trim().length > 0 &&
    Array.isArray(value.faqs) &&
    value.faqs.every(isValidFAQ)
  );
}

function isValidContent(value: unknown): value is FAQContent {
  if (!isObject(value)) return false;

  return (
    typeof value.description === "string" &&
    value.description.trim().length > 0 &&
    Array.isArray(value.categories) &&
    value.categories.every(isValidCategory)
  );
}

// GET /api/faqs/:page
router.get("/:page", async (req: Request, res: Response) => {
  const pageParam = req.params.page;

  if (typeof pageParam !== "string") {
    return res.status(400).json({
      success: false,
      message: "Invalid page parameter",
    });
  }

  const page = pageParam.toLowerCase();

  if (!validPages.includes(page as FAQPage)) {
    return res.status(404).json({
      success: false,
      message: "FAQ page not found",
    });
  }

  try {
    const [rows] = await pool.execute<FAQRow[]>(
      "SELECT page, description, categories FROM faqs WHERE page = ? LIMIT 1",
      [page]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `FAQs for "${page}" not found`,
      });
    }

    const row = rows[0];

    return res.status(200).json({
      success: true,
      data: {
        page: row.page,
        description: row.description,
        categories: parseCategories(row.categories),
      },
    });
  } catch (error) {
    console.error(`[API] Failed to fetch FAQs for "${page}":`, error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch FAQs",
    });
  }
});

// POST /api/faqs/:page — create or replace one page's FAQs
router.post("/:page", async (req: Request, res: Response) => {
  const pageParam = req.params.page;

  if (typeof pageParam !== "string") {
    return res.status(400).json({
      success: false,
      message: "Invalid page parameter",
    });
  }

  const page = pageParam.toLowerCase();

  if (!validPages.includes(page as FAQPage)) {
    return res.status(404).json({
      success: false,
      message: "FAQ page not found",
    });
  }

  const content: unknown = req.body;

  if (!isValidContent(content)) {
    return res.status(400).json({
      success: false,
      message: "Provide a description and a valid categories array.",
    });
  }

  try {
    await pool.execute<ResultSetHeader>(
      `INSERT INTO faqs (page, description, categories)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE
         description = VALUES(description),
         categories = VALUES(categories)`,
      [
        page,
        content.description.trim(),
        JSON.stringify(content.categories),
      ]
    );

    return res.status(200).json({
      success: true,
      message: `FAQs for "${page}" saved successfully`,
      data: {
        page,
        description: content.description.trim(),
        categories: content.categories,
      },
    });
  } catch (error) {
    console.error(`[API] Failed to save FAQs for "${page}":`, error);

    return res.status(500).json({
      success: false,
      message: "Failed to save FAQs",
    });
  }
});

// PUT /api/faqs/:page — update an existing page's FAQs
router.put("/:page", async (req: Request, res: Response) => {
  const pageParam = req.params.page;

  if (typeof pageParam !== "string") {
    return res.status(400).json({
      success: false,
      message: "Invalid page parameter",
    });
  }

  const page = pageParam.toLowerCase();

  if (!validPages.includes(page as FAQPage)) {
    return res.status(404).json({
      success: false,
      message: "FAQ page not found",
    });
  }

  const content: unknown = req.body;

  if (!isValidContent(content)) {
    return res.status(400).json({
      success: false,
      message: "Provide a description and a valid categories array.",
    });
  }

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `UPDATE faqs
       SET description = ?, categories = ?
       WHERE page = ?`,
      [
        content.description.trim(),
        JSON.stringify(content.categories),
        page,
      ]
    );

    if (result.affectedRows === 0) {
      const [rows] = await pool.execute<RowDataPacket[]>(
        "SELECT page FROM faqs WHERE page = ?",
        [page]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: `FAQs for "${page}" not found. Use POST to create them.`,
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: `FAQs for "${page}" updated successfully`,
      data: {
        page,
        description: content.description.trim(),
        categories: content.categories,
      },
    });
  } catch (error) {
    console.error(`[API] Failed to update FAQs for "${page}":`, error);

    return res.status(500).json({
      success: false,
      message: "Failed to update FAQs",
    });
  }
});

// DELETE /api/faqs/:page — delete one page's FAQs
router.delete("/:page", async (req: Request, res: Response) => {
  const pageParam = req.params.page;

  if (typeof pageParam !== "string") {
    return res.status(400).json({
      success: false,
      message: "Invalid page parameter",
    });
  }

  const page = pageParam.toLowerCase();

  if (!validPages.includes(page as FAQPage)) {
    return res.status(404).json({
      success: false,
      message: "FAQ page not found",
    });
  }

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      "DELETE FROM faqs WHERE page = ?",
      [page]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: `FAQs for "${page}" not found`,
      });
    }

    return res.status(200).json({
      success: true,
      message: `FAQs for "${page}" deleted successfully`,
    });
  } catch (error) {
    console.error(`[API] Failed to delete FAQs for "${page}":`, error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete FAQs",
    });
  }
});

export default router;
