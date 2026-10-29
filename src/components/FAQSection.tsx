
import { getFAQs } from "@/lib/faqs";
import FAQAccordion from "@/components/FAQAccordion";

type FAQSectionProps = {
  page: string;
};

export default async function FAQSection({
  page,
}: FAQSectionProps) {
  const faqData = await getFAQs(page);

  if (!faqData) {
    return null;
  }

  return <FAQAccordion data={faqData} />;
}
