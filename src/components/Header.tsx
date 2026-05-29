import { Link } from 'react-router'
import logoUrl from '../assets/home/logo.svg'
import phoneIconUrl from '../assets/phone-icon.svg'
import './Header.scss'

export function Header() {
  return (
    <header className="header">
      <Link to="/" className="header__logo-link" aria-label="RIMAC - Inicio">
        <img
          src={logoUrl}
          alt="RIMAC"
          className="header__logo"
          width={65}
          height={32}
        />
      </Link>
      <div className="header__contact">
        <p className="header__tagline">¡Compra por este medio!</p>
        <a
          href="tel:+51014116001"
          className="flex justify-between text-nowrap items-center gap-2 no-underline text-inherit"
        >
          <img
            src={phoneIconUrl}
            alt=""
          />
          <span className="header__phone-number">(01) 411 6001</span>
        </a>
      </div>
    </header>
  )
}
