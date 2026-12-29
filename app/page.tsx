import SiteHeader from '@/components/SiteHeader'
import Hero from '@/components/Hero'
import Summary from '@/components/Summary'
import Practice from '@/components/Practice'
import FeaturedCase from '@/components/FeaturedCase'
import Experience from '@/components/Experience'
import Stack from '@/components/Stack'
import Background from '@/components/Background'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <SiteHeader />
      <Hero />
      <Summary />
      <Practice />
      <FeaturedCase />
      <Experience />
      <Stack />
      <Background />
      <Contact />
    </main>
  )
}
