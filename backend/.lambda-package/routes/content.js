"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pageContent = pageContent;
exports.singletonContent = singletonContent;
const express_1 = require("express");
const repository_1 = require("../data/repository");
const object = (value) => !!value && typeof value === "object" && !Array.isArray(value);
const nonempty = (value) => typeof value === "string" && value.trim().length > 0;
const pages = ["home", "hair", "facial", "makeup"];
const validPage = (value) => pages.includes(value);
function pageContent(type, label) { const router = (0, express_1.Router)(); router.get("/", async (_q, res) => { try {
    const data = await (0, repository_1.listItems)(type);
    return res.status(200).json({ success: true, count: data.length, data });
}
catch (e) {
    console.error(e);
    return res.status(500).json({ success: false, message: `Failed to fetch ${label}` });
} }); router.get("/:page", async (req, res) => { const page = req.params.page?.trim().toLowerCase(); if (!page || !validPage(page))
    return res.status(404).json({ success: false, message: `${label} content not found for this page` }); try {
    const data = await (0, repository_1.getItem)(type, page);
    return data ? res.status(200).json({ success: true, data }) : res.status(404).json({ success: false, message: `${label} content not found for "${page}"` });
}
catch (e) {
    console.error(e);
    return res.status(500).json({ success: false, message: `Failed to fetch ${label}` });
} }); router.post("/", async (req, res) => { if (!object(req.body) || typeof req.body.page !== "string" || !validPage(req.body.page.trim().toLowerCase()))
    return res.status(400).json({ success: false, message: "Page must be home, hair, facial, or makeup" }); const page = req.body.page.trim().toLowerCase(); try {
    await (0, repository_1.putItem)(type, page, { ...req.body, page });
    return res.status(200).json({ success: true, message: `${label} saved successfully`, data: { ...req.body, page } });
}
catch (e) {
    console.error(e);
    return res.status(500).json({ success: false, message: `Failed to save ${label}` });
} }); router.put("/:page", async (req, res) => { const page = req.params.page?.trim().toLowerCase(); if (!page || !validPage(page))
    return res.status(400).json({ success: false, message: "Invalid page parameter" }); if (!object(req.body))
    return res.status(400).json({ success: false, message: "A valid request body is required" }); try {
    if (!await (0, repository_1.getItem)(type, page))
        return res.status(404).json({ success: false, message: `${label} content not found. Use POST to create it.` });
    await (0, repository_1.putItem)(type, page, { ...req.body, page });
    return res.status(200).json({ success: true, message: `${label} updated successfully`, data: { ...req.body, page } });
}
catch (e) {
    console.error(e);
    return res.status(500).json({ success: false, message: `Failed to update ${label}` });
} }); router.delete("/:page", async (req, res) => { const page = req.params.page?.trim().toLowerCase(); if (!page || !validPage(page))
    return res.status(400).json({ success: false, message: "Invalid page parameter" }); try {
    if (!await (0, repository_1.getItem)(type, page))
        return res.status(404).json({ success: false, message: `${label} content not found` });
    await (0, repository_1.deleteItem)(type, page);
    return res.status(200).json({ success: true, message: `${label} deleted successfully` });
}
catch (e) {
    console.error(e);
    return res.status(500).json({ success: false, message: `Failed to delete ${label}` });
} }); return router; }
function singletonContent(type, label) { const router = (0, express_1.Router)(); router.get("/", async (_q, res) => { try {
    const data = await (0, repository_1.getItem)(type, "default");
    return data ? res.status(200).json({ success: true, data }) : res.status(404).json({ success: false, message: `${label} content not found` });
}
catch (e) {
    console.error(e);
    return res.status(500).json({ success: false, message: `Failed to fetch ${label}` });
} }); router.post("/", async (req, res) => { if (!object(req.body))
    return res.status(400).json({ success: false, message: `Invalid ${label} content.` }); try {
    await (0, repository_1.putItem)(type, "default", req.body);
    return res.status(200).json({ success: true, message: `${label} content saved successfully`, data: req.body });
}
catch (e) {
    console.error(e);
    return res.status(500).json({ success: false, message: `Failed to save ${label}` });
} }); router.put("/", async (req, res) => { if (!object(req.body))
    return res.status(400).json({ success: false, message: `Invalid ${label} content.` }); try {
    if (!await (0, repository_1.getItem)(type, "default"))
        return res.status(404).json({ success: false, message: `${label} content not found. Use POST to create it.` });
    await (0, repository_1.putItem)(type, "default", req.body);
    return res.status(200).json({ success: true, message: `${label} content updated successfully`, data: req.body });
}
catch (e) {
    console.error(e);
    return res.status(500).json({ success: false, message: `Failed to update ${label}` });
} }); router.delete("/", async (_q, res) => { try {
    if (!await (0, repository_1.getItem)(type, "default"))
        return res.status(404).json({ success: false, message: `${label} content not found` });
    await (0, repository_1.deleteItem)(type, "default");
    return res.status(200).json({ success: true, message: `${label} content deleted successfully` });
}
catch (e) {
    console.error(e);
    return res.status(500).json({ success: false, message: `Failed to delete ${label}` });
} }); return router; }
