import radioCheckedUrl from '../assets/radio-checked.svg'
import radioDefaultUrl from '../assets/radio-default.svg'

type RadioIndicatorProps = {
  checked: boolean
}

export function RadioIndicator({ checked }: RadioIndicatorProps) {
  return (
    <img
      src={checked ? radioCheckedUrl : radioDefaultUrl}
      alt=""
      className="plans__radio"
      aria-hidden
    />
  )
}
