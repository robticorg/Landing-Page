import { CompatSection } from "./sections/Compat/CompatSection";
import { CommunitySection } from "./sections/Community/CommunitySection";
import { DocsSection } from "./sections/Docs/DocsSection";
import { FinalCtaSection } from "./sections/FinalCta/FinalCtaSection";
import { HeroSection } from "./sections/Hero/HeroSection";
import { LtsSection } from "./sections/Lts/LtsSection";
import { PrinciplesSection } from "./sections/Principles/PrinciplesSection";
import { ProductsSection } from "./sections/Products/ProductsSection";
import { TicketBotSection } from "./sections/TicketBot/TicketBotSection";
import { WorkflowSection } from "./sections/Workflow/WorkflowSection";
import { useHomePageState } from "./HomePage.state";

export function HomePage() {
  useHomePageState();

  return (
    <main id="top">
      <HeroSection />
      <CompatSection />
      <ProductsSection />
      <PrinciplesSection />
      <LtsSection />
      <WorkflowSection />
      <DocsSection />
      <TicketBotSection />
      <CommunitySection />
      <FinalCtaSection />
    </main>
  );
}
