
import { Router, Request, Response } from "express";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/db";

const router = Router();

interface TeamMember {
  name: string;
  role: string;
  image: string;
  experience: string;
  specialty: string;
  passion: string;
}

interface Statistic {
  value: string;
  label: string;
  icon: string;
  description: string;
}

interface SalonHighlightsData {
  headingFirstLine: string;
  headingSecondLine: string;
  tagline: string;
  description: string;
  team: TeamMember[];
  statistics: Statistic[];
}

interface SalonHighlightsRow extends RowDataPacket {
  id: number;
  headingFirstLine: string;
  headingSecondLine: string;
  tagline: string;
  description: string;
  team: string | TeamMember[];
  statistics: string | Statistic[];
}

function parseJsonArray<T>(value: string | T[]): T[] {
  const parsed: unknown =
    typeof value === "string" ? JSON.parse(value) : value;

  if (!Array.isArray(parsed)) {
    throw new Error("Invalid JSON array stored in salon_highlights");
  }

  return parsed as T[];
}

function normalizeData(row: SalonHighlightsRow): SalonHighlightsData {
  return {
    headingFirstLine: row.headingFirstLine,
    headingSecondLine: row.headingSecondLine,
    tagline: row.tagline,
    description: row.description,
    team: parseJsonArray<TeamMember>(row.team),
    statistics: parseJsonArray<Statistic>(row.statistics),
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTeamMember(value: unknown): value is TeamMember {
  if (!isObject(value)) return false;

  return (
    typeof value.name === "string" &&
    typeof value.role === "string" &&
    typeof value.image === "string" &&
    typeof value.experience === "string" &&
    typeof value.specialty === "string" &&
    typeof value.passion === "string"
  );
}

function isStatistic(value: unknown): value is Statistic {
  if (!isObject(value)) return false;

  return (
    typeof value.value === "string" &&
    typeof value.label === "string" &&
    typeof value.icon === "string" &&
    typeof value.description === "string"
  );
}

function isValidContent(value: unknown): value is SalonHighlightsData {
  if (!isObject(value)) return false;

  return (
    typeof value.headingFirstLine === "string" &&
    value.headingFirstLine.trim().length > 0 &&
    typeof value.headingSecondLine === "string" &&
    value.headingSecondLine.trim().length > 0 &&
    typeof value.tagline === "string" &&
    value.tagline.trim().length > 0 &&
    typeof value.description === "string" &&
    value.description.trim().length > 0 &&
    Array.isArray(value.team) &&
    value.team.every(isTeamMember) &&
    Array.isArray(value.statistics) &&
    value.statistics.every(isStatistic)
  );
}

// GET /api/salonHighlights
router.get("/", async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.execute<SalonHighlightsRow[]>(
      "SELECT * FROM salon_highlights WHERE id = ? LIMIT 1",
      [1]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Salon Highlights content not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: normalizeData(rows[0]),
    });
  } catch (error) {
    console.error("[API] Failed to fetch Salon Highlights:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch Salon Highlights",
    });
  }
});

// POST /api/salonHighlights — create or replace the configuration
router.post("/", async (req: Request, res: Response) => {
  const content: unknown = req.body;

  if (!isValidContent(content)) {
    return res.status(400).json({
      success: false,
      message:
        "Invalid content. Provide headingFirstLine, headingSecondLine, tagline, description, team, and statistics.",
    });
  }

  try {
    await pool.execute<ResultSetHeader>(
      `INSERT INTO salon_highlights (
        id, headingFirstLine, headingSecondLine,
        tagline, description, team, statistics
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        headingFirstLine = VALUES(headingFirstLine),
        headingSecondLine = VALUES(headingSecondLine),
        tagline = VALUES(tagline),
        description = VALUES(description),
        team = VALUES(team),
        statistics = VALUES(statistics)`,
      [
        1,
        content.headingFirstLine.trim(),
        content.headingSecondLine.trim(),
        content.tagline.trim(),
        content.description.trim(),
        JSON.stringify(content.team),
        JSON.stringify(content.statistics),
      ]
    );

    return res.status(200).json({
      success: true,
      message: "Salon Highlights saved successfully",
      data: content,
    });
  } catch (error) {
    console.error("[API] Failed to save Salon Highlights:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save Salon Highlights",
    });
  }
});

// PUT /api/salonHighlights — update an existing configuration
router.put("/", async (req: Request, res: Response) => {
  const content: unknown = req.body;

  if (!isValidContent(content)) {
    return res.status(400).json({
      success: false,
      message:
        "Invalid content. Provide headingFirstLine, headingSecondLine, tagline, description, team, and statistics.",
    });
  }

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `UPDATE salon_highlights
       SET headingFirstLine = ?,
           headingSecondLine = ?,
           tagline = ?,
           description = ?,
           team = ?,
           statistics = ?
       WHERE id = ?`,
      [
        content.headingFirstLine.trim(),
        content.headingSecondLine.trim(),
        content.tagline.trim(),
        content.description.trim(),
        JSON.stringify(content.team),
        JSON.stringify(content.statistics),
        1,
      ]
    );

    if (result.affectedRows === 0) {
      const [rows] = await pool.execute<RowDataPacket[]>(
        "SELECT id FROM salon_highlights WHERE id = ?",
        [1]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Salon Highlights not found. Use POST to create it.",
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: "Salon Highlights updated successfully",
      data: content,
    });
  } catch (error) {
    console.error("[API] Failed to update Salon Highlights:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update Salon Highlights",
    });
  }
});

// DELETE /api/salonHighlights — delete the entire configuration
router.delete("/", async (_req: Request, res: Response) => {
  try {
    const [result] = await pool.execute<ResultSetHeader>(
      "DELETE FROM salon_highlights WHERE id = ?",
      [1]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Salon Highlights content not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Salon Highlights deleted successfully",
    });
  } catch (error) {
    console.error("[API] Failed to delete Salon Highlights:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete Salon Highlights",
    });
  }
});

export default router;
