import {
  HowWeWorkHeroSection,
  HowWeWorkApproachSection,
  HowWeWorkTimelineSection,
  HowWeWorkCriteriaSection,
  HowWeWorkFinalSection,
} from '../components/sections/HowWeWorkSections'

export function HowWeWorkPage() {
  return (
    <div className="how-we-work-page">
      <HowWeWorkHeroSection />
      <HowWeWorkApproachSection />
      <HowWeWorkTimelineSection />
      <HowWeWorkCriteriaSection />
      <HowWeWorkFinalSection />
    </div>
  )
}
