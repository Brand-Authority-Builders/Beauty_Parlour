"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const heroes_json_1 = __importDefault(require("../data/heroes.json"));
const db_1 = __importDefault(require("../config/db"));
async function migrateHeroes() {
    const connection = await db_1.default.getConnection();
    try {
        await connection.beginTransaction();
        const sql = `
      INSERT INTO heroes (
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
        reviewerInitials = VALUES(reviewerInitials)
    `;
        for (const [page, hero] of Object.entries(heroes_json_1.default)) {
            await connection.execute(sql, [
                page,
                JSON.stringify(hero.headingLines),
                JSON.stringify(hero.description),
                hero.imageUrl,
                hero.rating,
                hero.reviewCount,
                JSON.stringify(hero.reviewerInitials),
            ]);
        }
        await connection.commit();
        console.log(`Successfully migrated ${Object.keys(heroes_json_1.default).length} hero records.`);
    }
    catch (error) {
        await connection.rollback();
        console.error("Heroes migration failed:", error);
        process.exitCode = 1;
    }
    finally {
        connection.release();
        await db_1.default.end();
    }
}
migrateHeroes();
