"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const services_1 = __importDefault(require("./routes/services"));
const faqs_1 = __importDefault(require("./routes/faqs"));
const whyChooseUs_1 = __importDefault(require("./routes/whyChooseUs"));
const salonHighlights_1 = __importDefault(require("./routes/salonHighlights"));
const reviews_1 = __importDefault(require("./routes/reviews"));
const heroes_1 = __importDefault(require("./routes/heroes"));
const serverless_http_1 = __importDefault(require("serverless-http"));
const app = (0, express_1.default)();
const PORT = 4000;
const allowedOrigins = [
    "http://localhost:3000",
    "https://dx63pwapofc5z.cloudfront.net",
];
app.use((0, cors_1.default)({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express_1.default.json());
app.get("/api/health", (_req, res) => {
    res.json({
        success: true,
        message: "Beauty website backend is running!",
    });
});
// Register API routes
app.use("/api/services", services_1.default);
app.use("/api/faqs", faqs_1.default);
app.use("/api/why-choose-us", whyChooseUs_1.default);
app.use("/api/salon-highlights", salonHighlights_1.default);
app.use("/api/reviews", reviews_1.default);
app.use("/api/heroes", heroes_1.default);
exports.handler = (0, serverless_http_1.default)(app);
if (require.main === module) {
    app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
}
exports.default = app;
