"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const faqs_json_1 = __importDefault(require("../data/faqs.json"));
const heroes_json_1 = __importDefault(require("../data/heroes.json"));
const reviews_json_1 = __importDefault(require("../data/reviews.json"));
const salonHighlights_json_1 = __importDefault(require("../data/salonHighlights.json"));
const services_json_1 = __importDefault(require("../data/services.json"));
const whyChooseUs_json_1 = __importDefault(require("../data/whyChooseUs.json"));
const repository_1 = require("../data/repository");
async function seed() {
    await Promise.all(services_json_1.default.map((item) => (0, repository_1.putItem)("services", item.id, item)));
    await Promise.all(Object.entries(faqs_json_1.default).map(([page, data]) => (0, repository_1.putItem)("faqs", page, { page, ...data })));
    await Promise.all(Object.entries(heroes_json_1.default).map(([page, data]) => (0, repository_1.putItem)("heroes", page, { page, ...data })));
    await Promise.all(Object.entries(whyChooseUs_json_1.default).map(([page, data]) => (0, repository_1.putItem)("whyChooseUs", page, { page, ...data })));
    await (0, repository_1.putItem)("reviews", "default", reviews_json_1.default);
    await (0, repository_1.putItem)("salonHighlights", "default", salonHighlights_json_1.default);
    console.log("DynamoDB seed completed.");
}
seed().catch((error) => { console.error("DynamoDB seed failed:", error); process.exitCode = 1; });
