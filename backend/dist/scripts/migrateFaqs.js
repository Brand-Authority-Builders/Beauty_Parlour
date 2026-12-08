"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const faqs_json_1 = __importDefault(require("../data/faqs.json"));
const db_1 = __importDefault(require("../config/db"));
const validPages = ["home", "facial", "makeup", "hair"];
async function migrateFaqs() {
    const connection = await db_1.default.getConnection();
    try {
        await connection.beginTransaction();
        const sql = `
      INSERT INTO faqs (page, description, categories)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE
        description = VALUES(description),
        categories = VALUES(categories)
    `;
        for (const page of validPages) {
            const pageData = faqs_json_1.default[page];
            await connection.execute(sql, [
                page,
                pageData.description,
                JSON.stringify(pageData.categories),
            ]);
            console.log(`Migrated FAQs for "${page}": ${pageData.categories.reduce((total, category) => total + category.faqs.length, 0)} questions`);
        }
        await connection.commit();
        console.log("All FAQ pages migrated successfully.");
    }
    catch (error) {
        await connection.rollback();
        console.error("FAQ migration failed:", error);
        process.exitCode = 1;
    }
    finally {
        connection.release();
        await db_1.default.end();
    }
}
migrateFaqs();
