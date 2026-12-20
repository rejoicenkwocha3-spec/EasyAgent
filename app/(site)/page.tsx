import Hero from "@/components/home/Hero";
import { WorkTabs, RolesExplorer } from "@/components/home/Tabs";
import { Jobs, Tools, Reach, Bring, Memory, Steps, Trust, PricingPreview, HomeFaq } from "@/components/home/Sections";
import { Heading, FinalCta, Arrow } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="section"><div className="container-x"><WorkTabs /></div></section>
      <Jobs />
      <section className="section">
        <div className="container-x">
          <Heading title="Hire me for every role you need." sub="These are a few of the roles people hand me. Most teams give me several at once, and I can switch between them in the same day." action={<Arrow href="/hire">See every role</Arrow>} />
          <RolesExplorer />
        </div>
      </section>
      <Tools />
      <Reach />
      <Bring />
      <Memory />
      <Steps />
      <Trust />
      <PricingPreview />
      <HomeFaq />
      <FinalCta title="Hire me today." sub="Free credits. No card required." />
    </>
  );
}
