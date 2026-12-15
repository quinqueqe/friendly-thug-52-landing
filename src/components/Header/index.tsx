import './Header.scss'

export default function Header() {
	return (
		<header className='header'>
			<div className='header__container container'>
				<a href='#hero' className='header__logo logo'>
					<span className='logo__mark'>FT</span>
					<span className='logo__text'>Friendly Thug 52 NGG</span>
				</a>

				<nav className='header__nav nav'>
					<a href='#about' className='nav__link'>
						О артисте
					</a>
					<a href='#tracks' className='nav__link'>
						Треки
					</a>
					<a href='#gallery' className='nav__link'>
						Галерея
					</a>
					<a href='#tour' className='nav__link'>
						Туры
					</a>
				</nav>

				<a href='#tour' className='header__cta cta'>
					Купить билет
				</a>
			</div>
		</header>
	)
}
