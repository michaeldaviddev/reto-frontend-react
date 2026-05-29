import { Link } from 'react-router'
import chevronLeftUrl from '../assets/plans/chevron-left.svg'
import './BackLink.scss'

type BackLinkProps = {
  to: string
  className?: string
}

export function BackLink({ to, className }: BackLinkProps) {
  return (
    <Link to={to} className={`back-link${className ? ` ${className}` : ''}`}>
      <img
        src={chevronLeftUrl}
        alt=""
        className="back-link__icon"
        aria-hidden
      />
      Volver
    </Link>
  )
}
