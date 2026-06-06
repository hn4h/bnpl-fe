import { APP_NAME } from '../../constants/app'
import { ROUTE_TITLES, type AppRouteId } from '../../constants/routes'

type HeaderProps = {
  activeRoute: AppRouteId
}

export function Header({ activeRoute }: HeaderProps) {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">{APP_NAME}</p>
        <h1>{ROUTE_TITLES[activeRoute]}</h1>
      </div>
      <button className="icon-button" aria-label="Thông báo" type="button">
        !
      </button>
    </header>
  )
}
