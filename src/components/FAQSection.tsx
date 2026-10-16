import { getFAQs, type FAQPageData } from "@/lib/faqs";
import FAQAccordion from "@/components/FAQAccordion";

type FAQSectionProps = {
  page: FAQPageData["page"];
};

export default async function FAQSection({
  page,
}: FAQSectionProps) {
  const faqData = await getFAQs(page);

  return <FAQAccordion data={faqData} />;
}