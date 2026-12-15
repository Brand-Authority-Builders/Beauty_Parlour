
import { Suspense } from "react";
import { getHero } from "@/lib/heroes";
import type { HeroPage } from "@/lib/heroes";
import HeroContent from "@/components/HeroContent";

type Props = {
  page: HeroPage;
};

async function HeroDataSection({ page }: Props) {
  const data = await getHero(page);

  return <HeroContent data={data} />;
}

export default function HeroSection({ page }: Props) {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen bg-[#fff8f6]"
          aria-label="Loading hero section"
        />
      }
    >
      <HeroDataSection page={page} />
    </Suspense>
  );
}
