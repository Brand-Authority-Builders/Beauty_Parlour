"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("./db"));
async function testConnection() {
    try {
        const [rows] = await db_1.default.query("SELECT 1 AS connected");
        console.log("MySQL connection successful:", rows);
    }
    catch (error) {
        console.error("MySQL connection failed:", error);
        process.exitCode = 1;
    }
    finally {
        await db_1.default.end();
    }
}
testConnection();
