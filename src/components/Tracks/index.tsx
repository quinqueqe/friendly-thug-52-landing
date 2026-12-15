import './Tracks.scss'

const tracks = [
	{ id: 1, title: 'Lost Angeles', duration: '3:12' },
	{ id: 2, title: 'No Gletcher Gang 2', duration: '2:58' },
	{ id: 3, title: 'Sladki Snov Rapper 2', duration: '3:40' },
	{ id: 4, title: 'OCG', duration: '3:05' },
	{ id: 5, title: 'AMMO', duration: '2:47' },
	{ id: 6, title: 'Graf Monte-Cristo', duration: '3:22' },
	{ id: 7, title: 'Mille Grazie', duration: '3:10' },
	{ id: 8, title: '2 Goyard', duration: '2:55' },
]

export default function Tracks() {
	return (
		<section id='tracks' className='tracks'>
			<div className='tracks__container container'>
				<h2 className='tracks__title section-title'>Треки</h2>

				<div className='tracks__list track-list'>
					{tracks.map(t => (
						<div key={t.id} className='track-list__item track'>
							<span className='track__num'>
								{String(t.id).padStart(2, '0')}
							</span>
							<span className='track__name'>{t.title}</span>
							<span className='track__dur'>{t.duration}</span>
							<button className='track__play play'>▶</button>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
