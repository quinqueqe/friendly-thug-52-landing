import { useState } from 'react'
import './Tour.scss'
import Modal from '../Modal'

type TourItem = {
	id: number
	city: string
	date: string
	venue: string
}

const dates: TourItem[] = [
	{ id: 1, city: 'Санкт-Петербург', date: '12.03', venue: 'Ледовый дворец' },
	{ id: 2, city: 'Москва', date: '18.03', venue: 'ВТБ Арена' },
	{ id: 3, city: 'Казань', date: '25.03', venue: 'Татнефть Арена' },
	{ id: 4, city: 'Екатеринбург', date: '02.04', venue: 'Екатеринбург-Экспо' },
]

export default function Tour() {
	const [activeModal, setActiveModal] = useState(false)
	const [selectedTour, setSelectedTour] = useState<TourItem | null>(null)

	const openModal = (tour: TourItem) => {
		setSelectedTour(tour)
		setActiveModal(true)
	}

	const closeModal = () => {
		setActiveModal(false)
		setSelectedTour(null)
	}

	return (
		<section id='tour' className='tour'>
			<div className='tour__container container'>
				<h2 className='tour__title section-title'>Туры</h2>

				<div className='tour__list tour-list'>
					{dates.map(d => (
						<div key={d.id} className='tour-list__item tour-item'>
							<span className='tour-item__date'>{d.date}</span>
							<span className='tour-item__city'>{d.city}</span>
							<span className='tour-item__venue'>{d.venue}</span>
							<button
								onClick={() => openModal(d)}
								className='tour-item__buy buy'
							>
								Билет
							</button>
						</div>
					))}
				</div>
			</div>

			{activeModal && <Modal tour={selectedTour} onClose={closeModal} />}
		</section>
	)
}
