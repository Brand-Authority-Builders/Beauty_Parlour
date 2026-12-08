"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildServiceHierarchy = buildServiceHierarchy;
const express_1 = require("express");
const repository_1 = require("../data/repository");
const router = (0, express_1.Router)();
const validPages = ["home", "facial", "hair", "makeup"];
const validId = (v) => typeof v === "string" && /^[a-z0-9-]+$/i.test(v);
const isService = (v) => { const s = v; return !!s && validId(s.id) && Array.isArray(s.page) && s.page.length > 0 && s.page.every((p) => validPages.includes(p)) && [s.name, s.icon, s.title, s.description, s.image, s.alt].every((x) => typeof x === "string") && Array.isArray(s.items) && s.items.every((x) => typeof x === "string"); };
const failure = (res, message, error) => { console.error(message, error); return res.status(500).json({ success: false, message }); };
/**
 * Converts the flat DynamoDB subservice records to the exact recursive shape
 * consumed by the service pages. An ancestry set prevents malformed cycles
 * from recursing indefinitely while retaining the record itself and every
 * original DynamoDB field.
 */
function buildServiceHierarchy(records) {
    const childrenByParent = new Map();
    for (const record of records) {
        if (!record || typeof record.id !== "string")
            continue;
        const parentId = typeof record.parent_id === "string" ? record.parent_id : null;
        const children = childrenByParent.get(parentId) ?? [];
        children.push(record);
        childrenByParent.set(parentId, children);
    }
    for (const children of childrenByParent.values()) {
        children.sort((a, b) => a.name.localeCompare(b.name));
    }
    const buildChildren = (parentId, ancestors) => (childrenByParent.get(parentId) ?? []).map((record) => {
        const hasCycle = ancestors.has(record.id);
        if (hasCycle) {
            console.warn(`Ignoring cyclic descendants below subservice "${record.id}".`);
        }
        const nextAncestors = new Set(ancestors);
        nextAncestors.add(record.id);
        return {
            ...record,
            subServices: hasCycle ? [] : buildChildren(record.id, nextAncestors),
        };
    });
    return buildChildren(null, new Set());
}
router.get("/", async (_req, res) => { try {
    const data = (await (0, repository_1.listItems)("services")).sort((a, b) => a.name.localeCompare(b.name));
    return res.json({ success: true, count: data.length, data });
}
catch (e) {
    return failure(res, "Failed to retrieve services", e);
} });
router.get("/id/:id", async (req, res) => { if (!validId(req.params.id))
    return res.status(400).json({ success: false, message: "Invalid service ID" }); try {
    const data = await (0, repository_1.getItem)("services", req.params.id);
    return data ? res.json({ success: true, data }) : res.status(404).json({ success: false, message: "Service not found" });
}
catch (e) {
    return failure(res, "Failed to retrieve service", e);
} });
router.get("/:serviceId/tree", async (req, res) => {
    const serviceId = req.params.serviceId;
    if (!validId(serviceId)) {
        return res.status(400).json({ success: false, message: "Invalid service ID" });
    }
    try {
        const service = await (0, repository_1.getItem)("services", serviceId);
        if (!service) {
            return res.status(404).json({ success: false, message: "Service not found" });
        }
        const subserviceRecords = await (0, repository_1.listItems)("serviceSubservices");
        const subServices = buildServiceHierarchy(subserviceRecords.filter((record) => record.service_id === serviceId));
        return res.json({
            success: true,
            data: {
                id: service.id,
                name: service.name,
                title: service.title,
                description: service.description,
                subServices,
            },
        });
    }
    catch (error) {
        return failure(res, "Failed to retrieve service hierarchy", error);
    }
});
router.get("/:page", async (req, res) => { const page = req.params.page?.toLowerCase(); if (!page)
    return res.status(400).json({ success: false, message: "Invalid page parameter" }); if (!validPages.includes(page))
    return res.status(404).json({ success: false, message: "Page not found" }); try {
    const data = (await (0, repository_1.listItems)("services")).filter(s => s.page.includes(page)).sort((a, b) => a.name.localeCompare(b.name));
    return res.json({ success: true, page, count: data.length, data });
}
catch (e) {
    return failure(res, "Failed to retrieve services", e);
} });
router.post("/", async (req, res) => { if (!isService(req.body))
    return res.status(400).json({ success: false, message: "Invalid service data. Check all required fields and page values." }); try {
    if (await (0, repository_1.getItem)("services", req.body.id))
        throw new Error("duplicate");
    await (0, repository_1.putItem)("services", req.body.id, req.body, "attribute_not_exists(PK)");
    return res.status(201).json({ success: true, message: "Service created successfully", data: req.body });
}
catch (e) {
    return failure(res, "Failed to create service. Check whether the ID already exists.", e);
} });
router.put("/:id", async (req, res) => { const id = req.params.id; if (!validId(id))
    return res.status(400).json({ success: false, message: "Invalid service ID" }); const service = { ...req.body, id }; if (!isService(service))
    return res.status(400).json({ success: false, message: "Invalid service data. Check all required fields and page values." }); try {
    if (!await (0, repository_1.getItem)("services", id))
        return res.status(404).json({ success: false, message: "Service not found" });
    await (0, repository_1.putItem)("services", id, service);
    return res.json({ success: true, message: "Service updated successfully", data: service });
}
catch (e) {
    return failure(res, "Failed to update service", e);
} });
router.delete("/:page/:id", async (req, res) => { const page = req.params.page?.toLowerCase(); const id = req.params.id; if (!page || !validId(id))
    return res.status(400).json({ success: false, message: "Invalid page or service ID" }); if (!validPages.includes(page))
    return res.status(400).json({ success: false, message: "Invalid page" }); try {
    const s = await (0, repository_1.getItem)("services", id);
    if (!s)
        return res.status(404).json({ success: false, message: "Service not found" });
    if (!s.page.includes(page))
        return res.status(404).json({ success: false, message: `Service is not assigned to the ${page} page` });
    const remainingPages = s.page.filter(p => p !== page);
    if (remainingPages.length)
        await (0, repository_1.putItem)("services", id, { ...s, page: remainingPages });
    else
        await (0, repository_1.deleteItem)("services", id);
    return res.json({ success: true, message: remainingPages.length ? `Service removed from ${page} page` : "Service deleted because it had no remaining pages", data: { id, removedPage: page, remainingPages } });
}
catch (e) {
    return failure(res, "Failed to remove service from page", e);
} });
exports.default = router;
