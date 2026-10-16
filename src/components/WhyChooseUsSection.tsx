
import { getWhyChooseUs, type Page } from "@/lib/whyChooseUs";
import WhyChooseUsContent from "@/components/WhyChooseUsContent";

type Props = {
  page: Page;
};

export default async function WhyChooseUsSection({
  page,
}: Props) {
  const data = await getWhyChooseUs(page);

  return <WhyChooseUsContent data={data} />;
}
