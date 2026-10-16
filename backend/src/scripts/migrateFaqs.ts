
import faqsData from "../data/faqs.json";
import pool from "../config/db";

const validPages = ["home", "facial", "makeup", "hair"] as const;

async function migrateFaqs() {
  const connection = await pool.getConnection();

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
      const pageData = faqsData[page];

      await connection.execute(sql, [
        page,
        pageData.description,
        JSON.stringify(pageData.categories),
      ]);

      console.log(
        `Migrated FAQs for "${page}": ${
          pageData.categories.reduce(
            (total, category) => total + category.faqs.length,
            0
          )
        } questions`
      );
    }

    await connection.commit();
    console.log("All FAQ pages migrated successfully.");
  } catch (error) {
    await connection.rollback();
    console.error("FAQ migration failed:", error);
    process.exitCode = 1;
  } finally {
    connection.release();
    await pool.end();
  }
}

migrateFaqs();
