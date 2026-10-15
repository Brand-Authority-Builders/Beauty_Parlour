
import { Router, Request, Response } from "express";
import servicesData from "../data/services.json";

const router = Router();

type Service = (typeof servicesData)[number];

const validPages = ["home", "facial", "hair", "makeup"];

// GET /api/services
// Returns all available services.
router.get("/", (_req: Request, res: Response) => {
  res.json({
    success: true,
    count: servicesData.length,
    data: servicesData,
  });
});

// GET /api/services/:page
// Returns services associated with a page.
router.get("/:page", (req: Request, res: Response) => {
  const pageParam = req.params.page;

    if (typeof pageParam !== "string") {
    return res.status(400).json({
        success: false,
        message: "Invalid page parameter",
    });
    }

    const page = pageParam.toLowerCase();

  if (!validPages.includes(page)) {
    return res.status(404).json({
      success: false,
      message: "Page not found",
    });
  }

  const services: Service[] = servicesData.filter((service) =>
    service.page.includes(page)
  );

  return res.json({
    success: true,
    page,
    count: services.length,
    data: services,
  });
});

export default router;
