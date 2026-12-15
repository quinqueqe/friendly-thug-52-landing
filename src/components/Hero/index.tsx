import './Hero.scss'

export default function Hero() {
	return (
		<section id='hero' className='hero'>
			<div className='hero__container container'>
				<div className='hero__content'>
					<span className='hero__badge badge'>
						Альбом «Most Valuable Pirate»
					</span>
					<h1 className='hero__title title'>
						Friendly Thug <span className='title__accent'>52 NGG</span>
					</h1>
					<p className='hero__subtitle subtitle'>
						Александр Романов — питерский рэпер, голос новой школы.
					</p>
					<div className='hero__actions actions'>
						<a href='#tracks' className='actions__btn actions__btn--primary'>
							Слушать
						</a>
						<a href='#tour' className='actions__btn actions__btn--ghost'>
							Туры
						</a>
					</div>
				</div>

				<div className='hero__visual visual'>
					<div className='visual__orb orb'></div>
					<div className='visual__card card'>
						<span className='card__label'>Сейчас в топе</span>
						<span className='card__value'>«Lost Angeles»</span>
					</div>
				</div>
			</div>
		</section>
	)
}
