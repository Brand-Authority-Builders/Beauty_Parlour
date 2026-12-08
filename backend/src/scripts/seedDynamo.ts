import "dotenv/config";
import faqs from "../data/faqs.json";
import heroes from "../data/heroes.json";
import reviews from "../data/reviews.json";
import salonHighlights from "../data/salonHighlights.json";
import services from "../data/services.json";
import whyChooseUs from "../data/whyChooseUs.json";
import { putItem } from "../data/repository";

async function seed() {
  await Promise.all((services as { id: string }[]).map((item) => putItem("services", item.id, item)));
  await Promise.all(Object.entries(faqs).map(([page, data]) => putItem("faqs", page, { page, ...data })));
  await Promise.all(Object.entries(heroes).map(([page, data]) => putItem("heroes", page, { page, ...data })));
  await Promise.all(Object.entries(whyChooseUs).map(([page, data]) => putItem("whyChooseUs", page, { page, ...data })));
  await putItem("reviews", "default", reviews);
  await putItem("salonHighlights", "default", salonHighlights);
  console.log("DynamoDB seed completed.");
}
seed().catch((error) => { console.error("DynamoDB seed failed:", error); process.exitCode = 1; });
