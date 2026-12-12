import { MotionConfig } from "framer-motion";
import { CareerPath, ProfileCard, SiteHeader } from "@/components/record/Profile";
import { AboutCard, CurrentWork, Engagements, ManagedPackages } from "@/components/record/Work";
import { TechnicalExpertise } from "@/components/record/Expertise";
import { Certifications, Contact, ExperienceTimeline } from "@/components/record/Sidebar";

/*
 * Two columns from 1080px. Below that the column wrappers dissolve (display: contents)
 * and the order-* classes set the single-column sequence, which brings Experience up
 * next to Current work instead of leaving it below every project card.
 */
export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="record font-rec text-rec-ink bg-rec-canvas antialiased min-h-screen selection:bg-rec-tint">
        <SiteHeader />
        <main className="max-w-[1240px] mx-auto px-[clamp(16px,3vw,40px)] pt-1 pb-10 box-border flex flex-col gap-4 sm:gap-5">
          <ProfileCard />
          <CareerPath />

          <div className="flex flex-col gap-4 sm:gap-5 min-[1080px]:flex-row min-[1080px]:items-start">
            <div className="contents min-[1080px]:flex min-[1080px]:flex-col min-[1080px]:gap-5 min-[1080px]:flex-[2_1_640px] min-[1080px]:min-w-0">
              <div className="order-1 min-w-0">
                <AboutCard />
              </div>
              <div className="order-2 min-w-0">
                <CurrentWork />
              </div>
              <div className="order-4 min-w-0">
                <TechnicalExpertise />
              </div>
              <div className="order-5 min-w-0">
                <ManagedPackages />
              </div>
              <div className="order-6 min-w-0">
                <Engagements />
              </div>
            </div>

            <div className="contents min-[1080px]:flex min-[1080px]:flex-col min-[1080px]:gap-5 min-[1080px]:flex-[1_1_320px] min-[1080px]:min-w-0">
              <div className="order-3 min-w-0">
                <ExperienceTimeline />
              </div>
              <div className="order-7 min-w-0">
                <Certifications />
              </div>
              <div className="order-8 min-w-0">
                <Contact />
              </div>
            </div>
          </div>

          <footer className="flex flex-wrap justify-between gap-x-6 gap-y-2 pt-3 text-[13px] leading-5 text-rec-muted">
            <span>© {new Date().getFullYear()} Piyush Dhaked</span>
            <span>Jaipur, Rajasthan, India</span>
          </footer>
        </main>
      </div>
    </MotionConfig>
  );
}
