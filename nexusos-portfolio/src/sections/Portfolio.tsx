import { Hero } from "~/sections/Hero";
import { ServicesSection } from "~/sections/ServicesSection";
import { DispomonsterArchitectureSection, DispomonsterEngineeringSection, DispomonsterSection } from "~/sections/DispomonsterSections";
import { NexusOSSection } from "~/sections/NexusOSSection";
import { WorkflowSection } from "~/sections/WorkflowSection";
import { ArchitectureSection } from "~/sections/ArchitectureSection";
import { NexusOSLibrarySection, GhostProtocolLibrarySection } from "~/sections/LibrarySection";
import { GhostProtocolSection } from "~/sections/GhostProtocolSection";
import { GhostProtocolWorkflowSection } from "~/sections/GhostProtocolWorkflowSection";
import { GhostProtocolArchitectureSection } from "~/sections/GhostProtocolArchitectureSection";
import { ProjectsSection } from "~/sections/ProjectsSection";
import { TransparencySection } from "~/sections/TransparencySection";
import { DemoAccessSection } from "~/sections/DemoAccessSection";
import { ContactSection } from "~/sections/ContactSection";

/** Page order mirrors the registry: overview, about, contact, services, case studies, then supporting sections. */
export function Portfolio() {
  return (
    <div className="portfolio-sheet">
      <Hero />
      <TransparencySection />
      <ContactSection />
      <ServicesSection />
      <DispomonsterSection />
      <DispomonsterEngineeringSection />
      <DispomonsterArchitectureSection />
      <NexusOSSection />
      <WorkflowSection />
      <ArchitectureSection />
      <NexusOSLibrarySection />
      <GhostProtocolSection />
      <GhostProtocolWorkflowSection />
      <GhostProtocolArchitectureSection />
      <GhostProtocolLibrarySection />
      <ProjectsSection />
      <DemoAccessSection />
    </div>
  );
}
