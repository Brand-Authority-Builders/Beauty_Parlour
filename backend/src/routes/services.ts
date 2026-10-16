
// import { Router, Request, Response } from "express";
// import servicesData from "../data/services.json";

// const router = Router();

// type Service = (typeof servicesData)[number];

// const validPages = ["home", "facial", "hair", "makeup"];

// // GET /api/services
// // Returns all available services.
// router.get("/", (_req: Request, res: Response) => {
//   res.json({
//     success: true,
//     count: servicesData.length,
//     data: servicesData,
//   });
// });

// // GET /api/services/:page
// // Returns services associated with a page.
// router.get("/:page", (req: Request, res: Response) => {
//   const pageParam = req.params.page;

//     if (typeof pageParam !== "string") {
//     return res.status(400).json({
//         success: false,
//         message: "Invalid page parameter",
//     });
//     }

//     const page = pageParam.toLowerCase();

//   if (!validPages.includes(page)) {
//     return res.status(404).json({
//       success: false,
//       message: "Page not found",
//     });
//   }

//   const services: Service[] = servicesData.filter((service) =>
//     service.page.includes(page)
//   );

//   return res.json({
//     success: true,
//     page,
//     count: services.length,
//     data: services,
//   });
// });

// export default router;




import { Router, Request, Response } from "express";
import pool from "../config/db";
import { RowDataPacket, ResultSetHeader } from "mysql2";

const router = Router();

const validPages = ["home", "facial", "hair", "makeup"] as const;
type Page = (typeof validPages)[number];

interface Service extends RowDataPacket {
  id: string;
  page: Page[];
  name: string;
  icon: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  alt: string;
  created_at?: Date;
  updated_at?: Date;
}

interface ServiceInput {
  id: string;
  page: Page[];
  name: string;
  icon: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  alt: string;
}

function normalizeService(service: Service) {
  return {
    ...service,
    page:
      typeof service.page === "string"
        ? JSON.parse(service.page)
        : service.page,
    items:
      typeof service.items === "string"
        ? JSON.parse(service.items)
        : service.items,
  };
}

function isValidService(body: unknown): body is ServiceInput {
  if (!body || typeof body !== "object") return false;

  const service = body as Record<string, unknown>;

  return (
    typeof service.id === "string" &&
    /^[a-z0-9-]+$/i.test(service.id) &&
    Array.isArray(service.page) &&
    service.page.length > 0 &&
    service.page.every(
      (page) =>
        typeof page === "string" &&
        (validPages as readonly string[]).includes(page)
    ) &&
    typeof service.name === "string" &&
    typeof service.icon === "string" &&
    typeof service.title === "string" &&
    typeof service.description === "string" &&
    Array.isArray(service.items) &&
    service.items.every((item) => typeof item === "string") &&
    typeof service.image === "string" &&
    typeof service.alt === "string"
  );
}

// GET /api/services — retrieve all services
router.get("/", async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<Service[]>(
      "SELECT * FROM services ORDER BY name"
    );

    const data = rows.map(normalizeService);

    return res.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    console.error("Failed to retrieve services:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve services",
    });
  }
});

// GET /api/services/id/:id — retrieve one service by ID
router.get("/id/:id", async (req: Request, res: Response) => {
  const id = req.params.id;

  if (typeof id !== "string") {
    return res.status(400).json({
      success: false,
      message: "Invalid service ID",
    });
  }

  try {
    const [rows] = await pool.execute<Service[]>(
      "SELECT * FROM services WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    return res.json({
      success: true,
      data: normalizeService(rows[0]),
    });
  } catch (error) {
    console.error("Failed to retrieve service:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve service",
    });
  }
});

// GET /api/services/:page — retrieve services for a page
router.get("/:page", async (req: Request, res: Response) => {
  const pageParam = req.params.page;

  if (typeof pageParam !== "string") {
    return res.status(400).json({
      success: false,
      message: "Invalid page parameter",
    });
  }

  const page = pageParam.toLowerCase();

  if (!(validPages as readonly string[]).includes(page)) {
    return res.status(404).json({
      success: false,
      message: "Page not found",
    });
  }

  try {
    const [rows] = await pool.execute<Service[]>(
      `SELECT * FROM services
       WHERE JSON_CONTAINS(page, JSON_QUOTE(?))
       ORDER BY name`,
      [page]
    );

    const data = rows.map(normalizeService);

    return res.json({
      success: true,
      page,
      count: data.length,
      data,
    });
  } catch (error) {
    console.error("Failed to retrieve page services:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve services",
    });
  }
});

// POST /api/services — create a service
router.post("/", async (req: Request, res: Response) => {
  if (!isValidService(req.body)) {
    return res.status(400).json({
      success: false,
      message: "Invalid service data. Check all required fields and page values.",
    });
  }

  const service = req.body;

  try {
    await pool.execute<ResultSetHeader>(
      `INSERT INTO services
        (id, page, name, icon, title, description, items, image, alt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        service.id,
        JSON.stringify(service.page),
        service.name,
        service.icon,
        service.title,
        service.description,
        JSON.stringify(service.items),
        service.image,
        service.alt,
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Service created successfully",
      data: service,
    });
  } catch (error) {
    console.error("Failed to create service:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create service. Check whether the ID already exists.",
    });
  }
});

// PUT /api/services/:id — update an existing service
router.put("/:id", async (req: Request, res: Response) => {
  const id = req.params.id;

  if (typeof id !== "string") {
    return res.status(400).json({
      success: false,
      message: "Invalid service ID",
    });
  }

  if (!isValidService({ ...req.body, id })) {
    return res.status(400).json({
      success: false,
      message: "Invalid service data. Check all required fields and page values.",
    });
  }

  const service = { ...req.body, id } as ServiceInput;

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `UPDATE services SET
        page = ?, name = ?, icon = ?, title = ?,
        description = ?, items = ?, image = ?, alt = ?
       WHERE id = ?`,
      [
        JSON.stringify(service.page),
        service.name,
        service.icon,
        service.title,
        service.description,
        JSON.stringify(service.items),
        service.image,
        service.alt,
        id,
      ]
    );

    if (result.affectedRows === 0) {
      const [existing] = await pool.execute<Service[]>(
        "SELECT id FROM services WHERE id = ?",
        [id]
      );

      if (existing.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Service not found",
        });
      }
    }

    return res.json({
      success: true,
      message: "Service updated successfully",
      data: service,
    });
  } catch (error) {
    console.error("Failed to update service:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update service",
    });
  }
});


/**
 * DELETE /api/services/:page/:id
 * Removes a service from one page only.
 * If the service belongs to no other pages, deletes its database record.
 */
router.delete("/:page/:id", async (req: Request, res: Response) => {
  const { page: pageParam, id } = req.params;

  if (
    typeof pageParam !== "string" ||
    typeof id !== "string"
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid page or service ID",
    });
  }

  const page = pageParam.toLowerCase();

  if (!(validPages as readonly string[]).includes(page)) {
    return res.status(400).json({
      success: false,
      message: "Invalid page",
    });
  }

  let connection;

  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [rows] = await connection.execute<Service[]>(
      "SELECT * FROM services WHERE id = ? FOR UPDATE",
      [id]
    );

    if (rows.length === 0) {
      await connection.rollback();

      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    const service = rows[0];

    const pages: string[] =
      typeof service.page === "string"
        ? JSON.parse(service.page)
        : service.page;

    if (!pages.includes(page)) {
      await connection.rollback();

      return res.status(404).json({
        success: false,
        message: `Service is not assigned to the ${page} page`,
      });
    }

    const remainingPages = pages.filter(
      (assignedPage) => assignedPage !== page
    );

    if (remainingPages.length > 0) {
      await connection.execute(
        "UPDATE services SET page = ? WHERE id = ?",
        [JSON.stringify(remainingPages), id]
      );

      await connection.commit();

      return res.json({
        success: true,
        message: `Service removed from ${page} page`,
        data: {
          id,
          removedPage: page,
          remainingPages,
        },
      });
    }

    await connection.execute(
      "DELETE FROM services WHERE id = ?",
      [id]
    );

    await connection.commit();

    return res.json({
      success: true,
      message: "Service deleted because it had no remaining pages",
      data: {
        id,
        removedPage: page,
        remainingPages: [],
      },
    });
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Failed to remove service from page:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to remove service from page",
    });
  } finally {
    connection?.release();
  }
});


export default router;
