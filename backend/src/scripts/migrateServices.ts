
import dotenv from "dotenv";
import servicesData from "../data/services.json";
import pool from "../config/db";

dotenv.config();

async function migrateServices() {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const sql = `
      INSERT INTO services
        (id, page, name, icon, title, description, items, image, alt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        page = VALUES(page),
        name = VALUES(name),
        icon = VALUES(icon),
        title = VALUES(title),
        description = VALUES(description),
        items = VALUES(items),
        image = VALUES(image),
        alt = VALUES(alt)
    `;

    for (const service of servicesData) {
      await connection.execute(sql, [
        service.id,
        JSON.stringify(service.page),
        service.name,
        service.icon,
        service.title,
        service.description,
        JSON.stringify(service.items),
        service.image,
        service.alt,
      ]);
    }

    await connection.commit();

    console.log(`Successfully migrated ${servicesData.length} services.`);
  } catch (error) {
    await connection.rollback();
    console.error("Services migration failed:", error);
    process.exitCode = 1;
  } finally {
    connection.release();
    await pool.end();
  }
}

migrateServices();
