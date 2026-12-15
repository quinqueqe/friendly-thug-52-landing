import './About.scss'

const facts = [
	{ id: 1, label: 'Студийных альбомов', value: '3' },
	{ id: 2, label: 'Слушателей в месяц', value: '842K+' },
	{ id: 3, label: 'Лет в игре', value: '7+' },
	{ id: 4, label: 'Хитов в топе', value: '10+' },
]

export default function About() {
	return (
		<section id='about' className='about'>
			<div className='about__container container'>
				<h2 className='about__title section-title'>О артисте</h2>
				<p className='about__lead'>
					Friendly Thug 52 NGG — питерский рэпер Александр Романов. Начинал с
					уличных записей, а после «Cruiser Aurora» стал одним из главных
					голосов новой волны русского хип-хопа. В его треках — дворы, скорость
					и мелодика.
				</p>

				<div className='about__facts facts'>
					{facts.map(f => (
						<div key={f.id} className='facts__item fact'>
							<span className='fact__value'>{f.value}</span>
							<span className='fact__label'>{f.label}</span>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
