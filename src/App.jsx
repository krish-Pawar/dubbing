import Navbar from './Components/layout/Navbar'
import Footer from './Components/layout/Footer'
import Hero from './Components/sections/Hero'
import Workspace from './Components/workspace/Workspace'
import HowItWorks from './Components/sections/HowItWorks'
import Features from './Components/sections/Features'
import Languages from './Components/sections/Languages'
import Pricing from './Components/sections/Pricing'
import './App.css'

function App() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Interactive Video Translation Workspace */}
        <Workspace />

        {/* How It Works Section */}
        <HowItWorks />

        {/* Features Section */}
        <Features />

        {/* Languages Section */}
        <Languages />

        {/* Pricing Section */}
        <Pricing />
      </main>

      {/* Footer */}
      <Footer />
    </>
  )
}

export default App