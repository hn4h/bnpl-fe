import { APP_NAME } from '../../constants/app'
import { ROUTE_TITLES, type AppRouteId } from '../../constants/routes'

type HeaderProps = {
  activeRoute: AppRouteId
  isNavigationOpen: boolean
  onMenuClick: () => void
}

export function Header({ activeRoute, isNavigationOpen, onMenuClick }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-title">
        <button
          className="icon-button menu-button"
          aria-controls="main-navigation"
          aria-expanded={isNavigationOpen}
          aria-label="Mở menu"
          onClick={onMenuClick}
          type="button"
        >
          ☰
        </button>
        <div>
          <p className="eyebrow">{APP_NAME}</p>
          <h1>{ROUTE_TITLES[activeRoute]}</h1>
        </div>
      </div>
      <button className="icon-button" aria-label="Thông báo" type="button">
        !
      </button>
    </header>
  )
}
