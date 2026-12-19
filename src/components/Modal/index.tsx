import { useState } from 'react'
import './Modal.scss'

type TourItem = {
	id: number
	city: string
	date: string
	venue: string
}

type ModalProps = {
	tour: TourItem | null
	onClose: () => void
}

export default function Modal({ tour, onClose }: ModalProps) {
	const [activeTour, setActiveTour] = useState(1)

	if (!tour) return null
	return (
		<div className='modal' onClick={onClose}>
			<div className='modal__content' onClick={e => e.stopPropagation()}>
				<button className='modal__close' onClick={onClose}>
					×
				</button>

				<h3 className='modal__title'>Билет на концерт</h3>

				<div className='modal__info'>
					<div className='modal__row'>
						<span className='modal__label'>Город:</span>
						<span className='modal__value'>{tour.city}</span>
					</div>
					<div className='modal__row'>
						<span className='modal__label'>Дата:</span>
						<span className='modal__value'>{tour.date}</span>
					</div>
					<div className='modal__row'>
						<span className='modal__label'>Площадка:</span>
						<span className='modal__value'>{tour.venue}</span>
					</div>
				</div>

				<div className='modal__prices'>
					<button
						className={
							activeTour === 1
								? 'modal__price modal__price--vip'
								: 'modal__price'
						}
						onClick={() => setActiveTour(1)}
					>
						Стандарт — 2500 ₽
					</button>
					<button
						className={
							activeTour === 2
								? 'modal__price modal__price--vip'
								: 'modal__price'
						}
						onClick={() => setActiveTour(2)}
					>
						VIP — 6000 ₽
					</button>
				</div>

				<a
					href='#hero'
					className='modal__confirm'
					onClick={() => {
						onClose()
						setTimeout(() => {
							window.alert('Вы успешно приобрели билет')
						}, 100)
					}}
				>
					Купить
				</a>
			</div>
		</div>
	)
}
