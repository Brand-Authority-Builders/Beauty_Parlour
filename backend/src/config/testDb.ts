
import pool from "./db";

async function testConnection() {
  try {
    const [rows] = await pool.query("SELECT 1 AS connected");

    console.log("MySQL connection successful:", rows);
  } catch (error) {
    console.error("MySQL connection failed:", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

testConnection();
