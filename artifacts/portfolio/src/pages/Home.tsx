import { MotionConfig } from "framer-motion";
import { CareerPath, ProfileCard, SiteHeader } from "@/components/record/Profile";
import { AboutCard, CurrentWork, Engagements, ManagedPackages } from "@/components/record/Work";
import { TechnicalExpertise } from "@/components/record/Expertise";
import { Certifications, Contact, ExperienceTimeline } from "@/components/record/Sidebar";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="record font-rec text-rec-ink bg-rec-canvas antialiased min-h-screen selection:bg-rec-tint">
        <SiteHeader />
        <div className="max-w-[1240px] mx-auto px-[clamp(16px,3vw,40px)] pt-1 pb-10 box-border flex flex-col gap-5">
          <ProfileCard />
          <CareerPath />

          <div className="flex flex-wrap items-start gap-5">
            <main className="flex-[2_1_640px] min-w-0 flex flex-col gap-5">
              <AboutCard />
              <CurrentWork />
              <TechnicalExpertise />
              <ManagedPackages />
              <Engagements />
            </main>

            <aside className="flex-[1_1_320px] min-w-0 flex flex-col gap-5">
              <ExperienceTimeline />
              <Certifications />
              <Contact />
            </aside>
          </div>

          <footer className="flex flex-wrap justify-between gap-x-6 gap-y-2 pt-3 text-[13px] leading-5 text-rec-muted">
            <span>© {new Date().getFullYear()} Piyush Dhaked</span>
            <span>Jaipur, Rajasthan, India</span>
          </footer>
        </div>
      </div>
    </MotionConfig>
  );
}
