import './Footer.scss'

const socials = ['Telegram', 'VK', 'YouTube', 'Spotify']

export default function Footer() {
	return (
		<footer className='footer'>
			<div className='footer__container container'>
				<div className='footer__brand brand'>
					<span className='brand__name'>Friendly Thug 52 NGG</span>
					<span className='brand__copy'>© 2026. Все права защищены.</span>
				</div>

				<div className='footer__socials socials'>
					{socials.map(s => (
						<a key={s} href='#' className='socials__link'>
							{s}
						</a>
					))}
				</div>

				<div className='footer__contacts contacts'>
					<a href='mailto:booking@friendlythug52.ru' className='contacts__link'>
						booking@friendlythug52.ru
					</a>
					<span className='contacts__addr'>
						Санкт-Петербург, ул. Музыкальная, 52
					</span>
				</div>
			</div>
		</footer>
	)
}
