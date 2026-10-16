
import salonHighlights from "../data/salonHighlights.json";
import pool from "../config/db";

async function migrateSalonHighlights() {
  const connection = await pool.getConnection();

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
      salonHighlights.headingFirstLine,
      salonHighlights.headingSecondLine,
      salonHighlights.tagline,
      salonHighlights.description,
      JSON.stringify(salonHighlights.team),
      JSON.stringify(salonHighlights.statistics),
    ]);

    await connection.commit();

    console.log("Salon Highlights migrated successfully.");
    console.log(`Team members: ${salonHighlights.team.length}`);
    console.log(`Statistics: ${salonHighlights.statistics.length}`);
  } catch (error) {
    await connection.rollback();
    console.error("Salon Highlights migration failed:", error);
    process.exitCode = 1;
  } finally {
    connection.release();
    await pool.end();
  }
}

migrateSalonHighlights();
