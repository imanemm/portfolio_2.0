import Header from './components/Header'
import Footer from './components/Footer'
import Book from './sections/Book'
import Crate  from './sections/Crate'
import Tour from './sections/Tour'
import Hero from './sections/Hero'
import Acts from './sections/Acts'  
import About from './sections/About'


function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Tour />
        <Crate />
        <Acts />
        <Book />
      </main>
      <Footer />
    </>
  )
}

export default App
