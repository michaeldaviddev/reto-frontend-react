import { Link } from 'react-router'
import './BackLink.scss'

type BackLinkProps = {
  to: string
}

export function BackLink({ to }: BackLinkProps) {
  return (
    <Link to={to} className="back-link">
      <img
        src="/assets/plans/chevron-left.svg"
        alt=""
        className="back-link__icon"
        aria-hidden
      />
      Volver
    </Link>
  )
}
