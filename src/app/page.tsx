import { existsSync } from "node:fs";
import path from "node:path";
import { profile } from "@/data/portfolio";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { About } from "@/components/sections/About";
import { Awards } from "@/components/sections/Awards";

export default function Home() {
  // Foto otomatis dipakai begitu file ada di /public (tanpa perlu ubah kode).
  const hasPortrait = existsSync(
    path.join(process.cwd(), "public", profile.portrait.replace(/^\//, "")),
  );

  return (
    <>
      <Hero hasPortrait={hasPortrait} />
      <Skills />
      <About />
      <Awards />
    </>
  );
}
