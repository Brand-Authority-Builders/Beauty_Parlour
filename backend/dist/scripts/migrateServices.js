"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const services_json_1 = __importDefault(require("../data/services.json"));
const db_1 = __importDefault(require("../config/db"));
dotenv_1.default.config();
async function migrateServices() {
    const connection = await db_1.default.getConnection();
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
        for (const service of services_json_1.default) {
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
        console.log(`Successfully migrated ${services_json_1.default.length} services.`);
    }
    catch (error) {
        await connection.rollback();
        console.error("Services migration failed:", error);
        process.exitCode = 1;
    }
    finally {
        connection.release();
        await db_1.default.end();
    }
}
migrateServices();
