import { NavLink } from "react-router-dom";
import "../CSS/Nav.css"; 
function Nav() {
  return (
    <nav className="nav-bar">
      <ul className="nav-list">
        <li><NavLink to="/" end className="nav-link">Inicio</NavLink></li>
        <li><NavLink to="/noticias" className="nav-link">Noticias</NavLink></li>
        <li><NavLink to="/mortandad" className="nav-link">Mortandad</NavLink></li>
      </ul>
    </nav>
  );
}
export default Nav;