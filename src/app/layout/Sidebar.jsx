import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "../config/navigation";
import Icon from "./icons";

export default function Sidebar({ open, onNavigate }) {
  return (
    <aside className={`app-sidebar${open ? " app-sidebar--open" : ""}`}>
      <nav aria-label="Main">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} onClick={onNavigate}>
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
