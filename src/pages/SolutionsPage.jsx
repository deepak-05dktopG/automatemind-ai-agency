import {
  SolutionsHeroSection,
  SolutionsGridSection,
  SolutionsBlueprintSections,
} from '../components/sections/SolutionsSections'

export function SolutionsPage() {
  return (
    <div className="solutions-page">
      <SolutionsHeroSection />
      <SolutionsGridSection />
      <SolutionsBlueprintSections />
    </div>
  )
}
