"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const reviews_json_1 = __importDefault(require("../data/reviews.json"));
const db_1 = __importDefault(require("../config/db"));
async function migrateReviews() {
    const connection = await db_1.default.getConnection();
    try {
        await connection.beginTransaction();
        const sql = `
      INSERT INTO reviews (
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
        videoReviews = VALUES(videoReviews)
    `;
        await connection.execute(sql, [
            1,
            reviews_json_1.default.heading,
            reviews_json_1.default.description,
            JSON.stringify(reviews_json_1.default.googleReviews),
            JSON.stringify(reviews_json_1.default.videoReviews),
        ]);
        await connection.commit();
        console.log("Successfully migrated Reviews content.");
        console.log(`Google reviews: ${reviews_json_1.default.googleReviews.length}`);
        console.log(`Video reviews: ${reviews_json_1.default.videoReviews.length}`);
    }
    catch (error) {
        await connection.rollback();
        console.error("Reviews migration failed:", error);
        process.exitCode = 1;
    }
    finally {
        connection.release();
        await db_1.default.end();
    }
}
migrateReviews();
