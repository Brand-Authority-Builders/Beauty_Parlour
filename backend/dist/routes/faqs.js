"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const repository_1 = require("../data/repository");
const router = (0, express_1.Router)();
const slug = (v) => typeof v === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v.trim().toLowerCase()) ? v.trim().toLowerCase() : null;
router.get("/:page", async (req, res) => { const page = slug(req.params.page); if (!page)
    return res.status(400).json({ success: false, message: "Invalid FAQ page slug" }); try {
    const data = await (0, repository_1.getItem)("faqs", page);
    return data ? res.status(200).json({ success: true, data: { page, ...data } }) : res.status(404).json({ success: false, message: `FAQs for "${page}" not found` });
}
catch (e) {
    console.error(e);
    return res.status(500).json({ success: false, message: "Failed to fetch FAQs" });
} });
for (const method of ["post", "put", "delete"])
    router[method]("/:page", async (req, res) => { const page = slug(req.params.page); if (!page)
        return res.status(400).json({ success: false, message: "Invalid FAQ page slug" }); try {
        const old = await (0, repository_1.getItem)("faqs", page);
        if (method === "put" && !old)
            return res.status(404).json({ success: false, message: `FAQs for "${page}" not found. Use POST to create them.` });
        if (method === "delete") {
            if (!old)
                return res.status(404).json({ success: false, message: `FAQs for "${page}" not found` });
            await (0, repository_1.deleteItem)("faqs", page);
            return res.json({ success: true, message: `FAQs for "${page}" deleted successfully` });
        }
        if (!req.body || typeof req.body.description !== "string" || !Array.isArray(req.body.categories))
            return res.status(400).json({ success: false, message: "Provide a description and a valid categories array." });
        const data = { description: req.body.description.trim(), categories: req.body.categories };
        await (0, repository_1.putItem)("faqs", page, data);
        return res.json({ success: true, message: `FAQs for "${page}" ${method === "post" ? "saved" : "updated"} successfully`, data: { page, ...data } });
    }
    catch (e) {
        console.error(e);
        return res.status(500).json({ success: false, message: `Failed to ${method === "delete" ? "delete" : method === "put" ? "update" : "save"} FAQs` });
    } });
exports.default = router;
