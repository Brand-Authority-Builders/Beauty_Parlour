import { Router } from "express";
import { deleteItem, getItem, listItems, putItem } from "../data/repository";

const router = Router();
const validPages = ["home", "facial", "hair", "makeup"] as const;
type Page = (typeof validPages)[number];
type Service = { id: string; page: Page[]; name: string; icon: string; title: string; description: string; items: string[]; image: string; alt: string };
type ServiceSubservice = {
  id: string;
  service_id: string;
  parent_id: string | null;
  name: string;
  description: string;
  [key: string]: unknown;
};
const validId = (v: unknown): v is string => typeof v === "string" && /^[a-z0-9-]+$/i.test(v);
const isService = (v: unknown): v is Service => { const s = v as Partial<Service>; return !!s && validId(s.id) && Array.isArray(s.page) && s.page.length > 0 && s.page.every((p) => validPages.includes(p)) && [s.name,s.icon,s.title,s.description,s.image,s.alt].every((x) => typeof x === "string") && Array.isArray(s.items) && s.items.every((x) => typeof x === "string"); };
const failure = (res: any, message: string, error: unknown) => { console.error(message, error); return res.status(500).json({success:false,message}); };

/**
 * Converts the flat DynamoDB subservice records to the exact recursive shape
 * consumed by the service pages. An ancestry set prevents malformed cycles
 * from recursing indefinitely while retaining the record itself and every
 * original DynamoDB field.
 */
export function buildServiceHierarchy(records: ServiceSubservice[]): Array<ServiceSubservice & { subServices: ServiceSubservice[] }> {
  const childrenByParent = new Map<string | null, ServiceSubservice[]>();

  for (const record of records) {
    if (!record || typeof record.id !== "string") continue;
    const parentId = typeof record.parent_id === "string" ? record.parent_id : null;
    const children = childrenByParent.get(parentId) ?? [];
    children.push(record);
    childrenByParent.set(parentId, children);
  }

  for (const children of childrenByParent.values()) {
    children.sort((a, b) => a.name.localeCompare(b.name));
  }

  const buildChildren = (
    parentId: string | null,
    ancestors: ReadonlySet<string>,
  ): Array<ServiceSubservice & { subServices: ServiceSubservice[] }> =>
    (childrenByParent.get(parentId) ?? []).map((record) => {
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
router.get("/", async (_req,res) => { try { const data=(await listItems<Service>("services")).sort((a,b)=>a.name.localeCompare(b.name)); return res.json({success:true,count:data.length,data}); } catch(e) { return failure(res,"Failed to retrieve services",e); } });
router.get("/id/:id", async(req,res) => { if(!validId(req.params.id)) return res.status(400).json({success:false,message:"Invalid service ID"}); try { const data=await getItem<Service>("services",req.params.id); return data ? res.json({success:true,data}) : res.status(404).json({success:false,message:"Service not found"}); } catch(e) { return failure(res,"Failed to retrieve service",e); } });
router.get("/:serviceId/tree", async(req,res) => {
  const serviceId = req.params.serviceId;
  if (!validId(serviceId)) {
    return res.status(400).json({ success: false, message: "Invalid service ID" });
  }

  try {
    const service = await getItem<Service>("services", serviceId);
    if (!service) {
      return res.status(404).json({ success: false, message: "Service not found" });
    }

    const subserviceRecords = await listItems<ServiceSubservice>("serviceSubservices");
    const subServices = buildServiceHierarchy(
      subserviceRecords.filter((record) => record.service_id === serviceId),
    );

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
  } catch (error) {
    return failure(res, "Failed to retrieve service hierarchy", error);
  }
});
router.get("/:page", async(req,res) => { const page=req.params.page?.toLowerCase() as Page; if(!page) return res.status(400).json({success:false,message:"Invalid page parameter"}); if(!validPages.includes(page)) return res.status(404).json({success:false,message:"Page not found"}); try { const data=(await listItems<Service>("services")).filter(s=>s.page.includes(page)).sort((a,b)=>a.name.localeCompare(b.name)); return res.json({success:true,page,count:data.length,data}); } catch(e) { return failure(res,"Failed to retrieve services",e); } });
router.post("/", async(req,res) => { if(!isService(req.body)) return res.status(400).json({success:false,message:"Invalid service data. Check all required fields and page values."}); try { if(await getItem<Service>("services",req.body.id)) throw new Error("duplicate"); await putItem("services",req.body.id,req.body,"attribute_not_exists(PK)"); return res.status(201).json({success:true,message:"Service created successfully",data:req.body}); } catch(e) { return failure(res,"Failed to create service. Check whether the ID already exists.",e); } });
router.put("/:id", async(req,res) => { const id=req.params.id; if(!validId(id)) return res.status(400).json({success:false,message:"Invalid service ID"}); const service={...req.body,id}; if(!isService(service)) return res.status(400).json({success:false,message:"Invalid service data. Check all required fields and page values."}); try { if(!await getItem<Service>("services",id)) return res.status(404).json({success:false,message:"Service not found"}); await putItem("services",id,service); return res.json({success:true,message:"Service updated successfully",data:service}); } catch(e) { return failure(res,"Failed to update service",e); } });
router.delete("/:page/:id", async(req,res) => { const page=req.params.page?.toLowerCase() as Page; const id=req.params.id; if(!page || !validId(id)) return res.status(400).json({success:false,message:"Invalid page or service ID"}); if(!validPages.includes(page)) return res.status(400).json({success:false,message:"Invalid page"}); try { const s=await getItem<Service>("services",id); if(!s) return res.status(404).json({success:false,message:"Service not found"}); if(!s.page.includes(page)) return res.status(404).json({success:false,message:`Service is not assigned to the ${page} page`}); const remainingPages=s.page.filter(p=>p!==page); if(remainingPages.length) await putItem("services",id,{...s,page:remainingPages}); else await deleteItem("services",id); return res.json({success:true,message:remainingPages.length?`Service removed from ${page} page`:"Service deleted because it had no remaining pages",data:{id,removedPage:page,remainingPages}}); } catch(e) { return failure(res,"Failed to remove service from page",e); } });
export default router;
