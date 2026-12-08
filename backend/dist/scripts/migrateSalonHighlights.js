"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const salonHighlights_json_1 = __importDefault(require("../data/salonHighlights.json"));
const db_1 = __importDefault(require("../config/db"));
async function migrateSalonHighlights() {
    const connection = await db_1.default.getConnection();
    try {
        await connection.beginTransaction();
        const sql = `
      INSERT INTO salon_highlights (
        id,
        headingFirstLine,
        headingSecondLine,
        tagline,
        description,
        team,
        statistics
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        headingFirstLine = VALUES(headingFirstLine),
        headingSecondLine = VALUES(headingSecondLine),
        tagline = VALUES(tagline),
        description = VALUES(description),
        team = VALUES(team),
        statistics = VALUES(statistics)
    `;
        await connection.execute(sql, [
            1,
            salonHighlights_json_1.default.headingFirstLine,
            salonHighlights_json_1.default.headingSecondLine,
            salonHighlights_json_1.default.tagline,
            salonHighlights_json_1.default.description,
            JSON.stringify(salonHighlights_json_1.default.team),
            JSON.stringify(salonHighlights_json_1.default.statistics),
        ]);
        await connection.commit();
        console.log("Salon Highlights migrated successfully.");
        console.log(`Team members: ${salonHighlights_json_1.default.team.length}`);
        console.log(`Statistics: ${salonHighlights_json_1.default.statistics.length}`);
    }
    catch (error) {
        await connection.rollback();
        console.error("Salon Highlights migration failed:", error);
        process.exitCode = 1;
    }
    finally {
        connection.release();
        await db_1.default.end();
    }
}
migrateSalonHighlights();
