
import reviewsData from "../data/reviews.json";
import pool from "../config/db";

async function migrateReviews() {
  const connection = await pool.getConnection();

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
      reviewsData.heading,
      reviewsData.description,
      JSON.stringify(reviewsData.googleReviews),
      JSON.stringify(reviewsData.videoReviews),
    ]);

    await connection.commit();

    console.log("Successfully migrated Reviews content.");
    console.log(`Google reviews: ${reviewsData.googleReviews.length}`);
    console.log(`Video reviews: ${reviewsData.videoReviews.length}`);
  } catch (error) {
    await connection.rollback();
    console.error("Reviews migration failed:", error);
    process.exitCode = 1;
  } finally {
    connection.release();
    await pool.end();
  }
}

migrateReviews();
