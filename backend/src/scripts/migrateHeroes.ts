
import heroesData from "../data/heroes.json";
import pool from "../config/db";

async function migrateHeroes() {
  const connection = await pool.getConnection();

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

    for (const [page, hero] of Object.entries(heroesData)) {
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

    console.log(
      `Successfully migrated ${Object.keys(heroesData).length} hero records.`
    );
  } catch (error) {
    await connection.rollback();
    console.error("Heroes migration failed:", error);
    process.exitCode = 1;
  } finally {
    connection.release();
    await pool.end();
  }
}

migrateHeroes();
