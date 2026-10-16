
import whyChooseUsData from "../data/whyChooseUs.json";
import pool from "../config/db";

async function migrateWhyChooseUs() {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const sql = `
      INSERT INTO why_choose_us (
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
        benefits = VALUES(benefits)
    `;

    for (const [page, content] of Object.entries(whyChooseUsData)) {
      await connection.execute(sql, [
        page,
        content.heading,
        content.description,
        content.defaultImage,
        content.defaultAlt,
        content.defaultVisualTitle,
        content.defaultVisualDescription,
        JSON.stringify(content.reasons),
        JSON.stringify(content.benefits),
      ]);
    }

    await connection.commit();

    console.log(
      `Successfully migrated ${Object.keys(whyChooseUsData).length} Why Choose Us records.`
    );
  } catch (error) {
    await connection.rollback();
    console.error("Why Choose Us migration failed:", error);
    process.exitCode = 1;
  } finally {
    connection.release();
    await pool.end();
  }
}

migrateWhyChooseUs();
