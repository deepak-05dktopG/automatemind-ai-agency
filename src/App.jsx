import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { ScrollManager } from './components/ScrollManager'
import { SeoManager } from './components/SeoManager'
import { HomePage } from './pages/HomePage'

const ServicesPage = lazy(() => import('./pages/ServicesPage').then(({ ServicesPage }) => ({ default: ServicesPage })))
const SolutionsPage = lazy(() => import('./pages/SolutionsPage').then(({ SolutionsPage }) => ({ default: SolutionsPage })))
const IndustriesPage = lazy(() => import('./pages/IndustriesPage').then(({ IndustriesPage }) => ({ default: IndustriesPage })))
const HowWeWorkPage = lazy(() => import('./pages/HowWeWorkPage').then(({ HowWeWorkPage }) => ({ default: HowWeWorkPage })))
const AboutPage = lazy(() => import('./pages/AboutPage').then(({ AboutPage }) => ({ default: AboutPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then(({ ContactPage }) => ({ default: ContactPage })))
const MobilePreviewPage = lazy(() => import('./pages/MobilePreviewPage').then(({ MobilePreviewPage }) => ({ default: MobilePreviewPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(({ NotFoundPage }) => ({ default: NotFoundPage })))

export function AppRoutes() {
  return (
    <>
      <SeoManager />
      <ScrollManager />
      <div className="site-shell">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<Suspense fallback={null}><ServicesPage /></Suspense>} />
            <Route path="/solutions" element={<Suspense fallback={null}><SolutionsPage /></Suspense>} />
            <Route path="/industries" element={<Suspense fallback={null}><IndustriesPage /></Suspense>} />
            <Route path="/how-we-work" element={<Suspense fallback={null}><HowWeWorkPage /></Suspense>} />
            <Route path="/about" element={<Suspense fallback={null}><AboutPage /></Suspense>} />
            <Route path="/contact" element={<Suspense fallback={null}><ContactPage /></Suspense>} />
            <Route path="/mobile-preview" element={<Suspense fallback={null}><MobilePreviewPage /></Suspense>} />
            <Route path="*" element={<Suspense fallback={null}><NotFoundPage /></Suspense>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
