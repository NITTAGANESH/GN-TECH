import './theme.css'
import useMotion from './useMotion'
import TopOffer from './components/TopOffer'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Laptops from './components/Laptops'
import Products from './components/Products'
import About from './components/About'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
// Chat widget temporarily disabled - re-enable by restoring the import
// and <ChatWidget /> below when ready to launch it.
// import ChatWidget from './components/ChatWidget'
import Toast from './components/Toast'

export default function Site() {
  useMotion()

  return (
    <div className="site">
      <TopOffer />
      <Header />
      <Hero />
      <Stats />
      <Services />
      <Gallery />
      <Laptops />
      <Products />
      <About />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingButtons />
      <Toast />
    </div>
  )
}
