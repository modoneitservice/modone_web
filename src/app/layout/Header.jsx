import { logout, useSession } from "@/modules/auth";
import { APP } from "@/shared/config/app";
import Icon from "./icons";

export default function Header({ onMenuClick }) {
  const user = useSession();

  // No navigate() needed: clearing the session makes <ProtectedRoute /> redirect to login.
  return (
    <header className="app-header">
      <button
        type="button"
        className="app-header__menu"
        onClick={onMenuClick}
        aria-label="Toggle navigation menu"
      >
        <Icon name="menu" size={24} />
      </button>

      <h2 className="app-header__title">{APP.name}</h2>

      <div className="app-header__user">
        <span>{user?.email}</span>
        <button type="button" onClick={logout}>Logout</button>
      </div>
    </header>
  );
}
