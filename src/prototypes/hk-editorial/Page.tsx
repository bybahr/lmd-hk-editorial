import { useEffect } from 'react'
import './styles.css'
import Header from './Header'
import Hero from './Hero'
import { Green, Intro, MadeInSaudi, Milestone } from './Story'
import { Cases, Featured, Products } from './Work'
import { Contact, Footer, News } from './Press'

// hk-editorial: leyardhk.com's homepage model, laid out like a design-led
// architecture/engineering firm site. Order follows HK: landmark hero, intro + stats,
// anniversary (here: the Saudi JV), product milestone, green, featured cases,
// product grid, case grid, news, contact.
export default function Page() {
  useEffect(() => {
    document.title = 'Leyard Middle East · hk-editorial'
  }, [])
  return (
    <div className="hke min-h-screen overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <Intro />
        <MadeInSaudi />
        <Milestone />
        <Featured />
        <Products />
        <Cases />
        <Green />
        <News />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
