import { Hero } from "@/components/home/Hero";
import { Problem } from "@/components/home/Problem";
import { WhatWeBuild } from "@/components/home/WhatWeBuild";
import { FeaturedBuilds } from "@/components/home/FeaturedBuilds";
import { Method } from "@/components/home/Method";
import { Founders } from "@/components/home/Founders";
import { Cta } from "@/components/home/Cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <WhatWeBuild />
      <FeaturedBuilds />
      <Method />
      <Founders />
      <Cta />
    </>
  );
}
