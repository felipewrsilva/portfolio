import SiteHeader from '@/components/SiteHeader'
import Hero from '@/components/Hero'
import Summary from '@/components/Summary'
import OnePager from '@/components/OnePager'
import FeaturedCase from '@/components/FeaturedCase'
import Technologies from '@/components/Technologies'
import Experience from '@/components/Experience'
import Background from '@/components/Background'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <SiteHeader />
      <Hero />
      <Summary />
      <OnePager />
      <FeaturedCase />
      <Experience />
      <Technologies />
      <Background />
      <Contact />
    </main>
  )
}
