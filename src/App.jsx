import { lazy, Suspense, useEffect } from 'react'
import SeoHead from './components/SeoHead'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Sliders from './components/Sliders'
import Trending from './components/Trending'
import Features from './components/Features'
import FireStick from './components/FireStick'
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import { initSpaPageViews } from './lib/analytics'
import { getBlogPost } from './data/blogPosts'

// Only off-homepage routes stay lazy. Homepage sections must ship with the first JS
// bundle: iOS Safari/Chrome (WebKit) can stall a React.lazy() chunk waterfall for
// minutes, which left navbar + hero visible and the rest blank.
const Blog = lazy(() => import('./components/Blog'))
const Setup = lazy(() => import('./components/Setup'))
const FAQ = lazy(() => import('./components/FAQ'))
const About = lazy(() => import('./components/About'))
const Terms = lazy(() => import('./components/Terms'))
const Privacy = lazy(() => import('./components/Privacy'))

function SectionFallback() {
  return <div className="min-h-[200px]" aria-hidden="true" />
}

function PageLayout({ children, seoTitle, seoDescription, seoPath }) {
  return (
    <div className="w-full min-h-screen bg-[#0a0a0a] text-white antialiased">
      <SeoHead title={seoTitle} description={seoDescription} path={seoPath} />
      <Navbar />
      <Suspense fallback={<SectionFallback />}>
        {children}
      </Suspense>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

function App() {
  useEffect(() => initSpaPageViews(), [])

  const path = window.location.pathname.replace(/\/$/, '') || '/'

  if (path === '/blog') {
    return (
      <PageLayout>
        <div className="pt-24 min-h-[70vh]">
          <Blog />
        </div>
      </PageLayout>
    )
  }

  const blogMatch = path.match(/^\/blog\/([^/?]+)$/)
  if (blogMatch) {
    const selectedSlug = decodeURIComponent(blogMatch[1])
    const selectedPost = getBlogPost(selectedSlug)
    if (selectedPost) {
      return (
        <PageLayout
          seoTitle={selectedPost.metaTitle || selectedPost.title}
          seoDescription={selectedPost.metaDescription || selectedPost.desc}
          seoPath={path}
        >
          <div className="pt-24 min-h-[70vh]">
            <Blog selectedSlug={selectedSlug} />
          </div>
        </PageLayout>
      )
    }
    return (
      <PageLayout>
        <div className="pt-24 min-h-[70vh]">
          <Blog selectedSlug={selectedSlug} />
        </div>
      </PageLayout>
    )
  }

  if (path === '/pricing') {
    return (
      <PageLayout>
        <div className="pt-16 min-h-[70vh]">
          <Pricing />
        </div>
      </PageLayout>
    )
  }

  if (path === '/setup') {
    return (
      <PageLayout>
        <div className="pt-16 min-h-[70vh]">
          <Setup />
        </div>
      </PageLayout>
    )
  }

  if (path === '/faq') {
    return (
      <PageLayout>
        <div className="pt-16 min-h-[70vh]">
          <FAQ />
        </div>
      </PageLayout>
    )
  }

  if (path === '/contact') {
    return (
      <PageLayout>
        <div className="pt-16 min-h-[70vh]">
          <Contact />
        </div>
      </PageLayout>
    )
  }

  if (path === '/about') {
    return (
      <PageLayout>
        <About />
      </PageLayout>
    )
  }

  if (path === '/terms' || path === '/refund' || path === '/refund-policy' || path === '/refunds-policy') {
    return (
      <PageLayout>
        <Terms />
      </PageLayout>
    )
  }

  if (path === '/privacy') {
    return (
      <PageLayout>
        <Privacy />
      </PageLayout>
    )
  }

  return (
    <div className="w-full min-h-screen bg-[#0a0a0a] text-white antialiased">
      <SeoHead />
      <Navbar />
      <Hero />
      <Sliders />
      <Trending />
      <Features />
      <FireStick />
      <Pricing />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
