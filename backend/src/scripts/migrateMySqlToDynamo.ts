
// import "dotenv/config";
// import mysql from "mysql2/promise";
// import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
// import {
//   BatchWriteCommand,
//   DynamoDBDocumentClient,
// } from "@aws-sdk/lib-dynamodb";

// const REGION = process.env.AWS_REGION || "ap-southeast-2";
// const TABLE_NAME = process.env.TABLE_NAME || "beauty-parlour-prod";

// const mysqlConfig = {
//   host: process.env.DB_HOST || process.env.MYSQL_HOST || "127.0.0.1",
//   port: Number(process.env.DB_PORT || process.env.MYSQL_PORT || 3306),
//   user: process.env.DB_USER || process.env.MYSQL_USER || "beauty_app",
//   password: process.env.DB_PASSWORD || process.env.MYSQL_PASSWORD || "",
//   database: process.env.DB_NAME || process.env.MYSQL_DATABASE || "beauty_parlour",
// };

// const client = DynamoDBDocumentClient.from(
//   new DynamoDBClient({ region: REGION }),
//   { marshallOptions: { removeUndefinedValues: true } }
// );

// type Row = Record<string, any>;

// const jsonColumns = new Set([
//   "page",
//   "categories",
//   "headingLines",
//   "reviewerInitials",
//   "serviceTable",
//   "googleReviews",
//   "videoReviews",
//   "team",
//   "statistics",
//   "reasons",
//   "benefits",
//   "items",
// ]);

// function normalizeValue(value: any, key?: string): any {
//   if (value instanceof Date) return value.toISOString();

//   if (typeof value === "string" && key && jsonColumns.has(key)) {
//     try {
//       return JSON.parse(value);
//     } catch {
//       return value;
//     }
//   }

//   if (Array.isArray(value)) {
//     return value.map((item) => normalizeValue(item));
//   }

//   if (value && typeof value === "object") {
//     return Object.fromEntries(
//       Object.entries(value).map(([childKey, childValue]) => [
//         childKey,
//         normalizeValue(childValue, childKey),
//       ])
//     );
//   }

//   return value;
// }

// async function readTable(
//   connection: mysql.Connection,
//   table: string
// ): Promise<Row[]> {
//   const [rows] = await connection.query(`SELECT * FROM \`${table}\``);
//   return (rows as Row[]).map((row) => normalizeValue(row));
// }

// function makeItem(type: string, id: string, data: Row) {
//   return {
//     PK: `CONTENT#${type}`,
//     SK: `ITEM#${id}`,
//     data,
//   };
// }

// async function writeBatch(items: Row[]) {
//   let pending = items.map((Item) => ({ PutRequest: { Item } }));
//   let attempts = 0;

//   while (pending.length > 0) {
//     const result = await client.send(
//       new BatchWriteCommand({
//         RequestItems: {
//           [TABLE_NAME]: pending,
//         },
//       })
//     );

//     pending = result.UnprocessedItems?.[TABLE_NAME] || [];

//     if (pending.length > 0) {
//       attempts++;

//       if (attempts >= 8) {
//         throw new Error(
//           `DynamoDB still has ${pending.length} unprocessed records after retries.`
//         );
//       }

//       console.log(`Retrying ${pending.length} unprocessed records...`);
//       await new Promise((resolve) =>
//         setTimeout(resolve, Math.min(1000 * 2 ** attempts, 10000))
//       );
//     }
//   }
// }

// async function migrate() {
//   let connection: mysql.Connection | undefined;

//   try {
//     console.log("Connecting to local MySQL...");
//     connection = await mysql.createConnection(mysqlConfig);

//     console.log("Connected to MySQL database:", mysqlConfig.database);

//     const records: Row[] = [];

//     const services = await readTable(connection, "services");
//     for (const row of services) {
//       records.push(makeItem("services", String(row.id), row));
//     }

//     const subservices = await readTable(connection, "service_subservices");
//     for (const row of subservices) {
//       records.push(makeItem("serviceSubservices", String(row.id), row));
//     }

//     const faqs = await readTable(connection, "faqs");
//     for (const row of faqs) {
//       records.push(makeItem("faqs", String(row.page), row));
//     }

//     const heroes = await readTable(connection, "heroes");
//     for (const row of heroes) {
//       records.push(makeItem("heroes", String(row.page), row));
//     }

//     const reviews = await readTable(connection, "reviews");
//     for (const row of reviews) {
//       records.push(makeItem("reviews", "default", row));
//     }

//     const highlights = await readTable(connection, "salon_highlights");
//     for (const row of highlights) {
//       records.push(makeItem("salonHighlights", "default", row));
//     }

//     const whyChooseUs = await readTable(connection, "why_choose_us");
//     for (const row of whyChooseUs) {
//       records.push(makeItem("whyChooseUs", String(row.page), row));
//     }

//     console.log("\nMySQL records collected:");
//     console.log("Services:", services.length);
//     console.log("Subservices:", subservices.length);
//     console.log("FAQs:", faqs.length);
//     console.log("Heroes:", heroes.length);
//     console.log("Reviews:", reviews.length);
//     console.log("Salon highlights:", highlights.length);
//     console.log("Why choose us:", whyChooseUs.length);
//     console.log("Total:", records.length);

//     if (records.length !== 237) {
//       throw new Error(
//         `Expected 237 records but found ${records.length}. Migration stopped before uploading.`
//       );
//     }

//     console.log("\nUploading records to DynamoDB...");

//     for (let i = 0; i < records.length; i += 25) {
//       const batch = records.slice(i, i + 25);
//       await writeBatch(batch);
//       console.log(`Uploaded ${Math.min(i + 25, records.length)} / ${records.length}`);
//     }

//     console.log("\nMigration completed successfully.");
//   } catch (error) {
//     console.error("\nMigration failed:", error);
//     process.exitCode = 1;
//   } finally {
//     if (connection) await connection.end();
//   }
// }

// migrate();
