import './App.css'
import SplitHero from './components/SplitHero/SplitHero'

function App() {

  return (
    <>
      <nav className='navbar'>Inicio / Nav</nav>

      <div className='main-wrapper'>
        <SplitHero />
      </div>
      
      <section className='next-content'>
        <h2>Mis Proyectos</h2>
        <p>Feid es clave</p>
      </section>
    </>
  )
}

export default App
