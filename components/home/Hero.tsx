import { db } from "@/lib/db";
import { heroSlides } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import HeroSlider from "./HeroSlider";

export default async function Hero() {
  const slides = await db
    .select()
    .from(heroSlides)
    .where(eq(heroSlides.isActive, true))
    .orderBy(asc(heroSlides.urutan));

  return <HeroSlider slides={slides} />;
}
