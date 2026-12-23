import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { Nav } from "@/components/site/nav";
import { Industries, Intro, Process, Tech, Why } from "@/components/site/sections";
import { Services } from "@/components/site/services";
import { Showcase } from "@/components/site/showcase";
import { Cursor, SiteMotion } from "@/components/site/site-motion";

const title = "OZE Technologies — We Engineer What's Next";
const description =
  "Custom software, web and mobile apps, AI solutions, SaaS, ERP and CRM — engineered by OZE Technologies. Tell us what you're planning.";

// No og:image here, so hosting can supply the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative">
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Services />
        <Showcase />
        <Tech />
        <Industries />
        <Process />
        <Why />
        <Contact />
      </main>
      <Footer />
      <SiteMotion />
    </div>
  );
}
