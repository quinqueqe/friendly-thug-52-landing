import About from './components/About'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Header from './components/Header'
import Hero from './components/Hero'
import Tour from './components/Tour'
import Tracks from './components/Tracks'

export default function App() {
	return (
		<div className='app'>
			<Header />
			<main className='main'>
				<Hero />
				<About />
				<Tracks />
				<Gallery />
				<Tour />
			</main>
			<Footer />
		</div>
	)
}
