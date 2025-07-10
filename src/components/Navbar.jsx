// Navbar.jsx

import styles from "./Navbar.module.css"
import LogoSVG from "./svg/LogoSVG"
import Settings from "./Settings"
import { NavLink } from 'react-router-dom'

import { useDispatch } from "react-redux"
import { setRouteLoading } from "../redux/routeSlice"
import { useLocation } from "react-router-dom"

const Navbar = () => {

  const dispatch = useDispatch()
  const location = useLocation()

  const handleClick = (targetPath) => {
    // console.log("location", location);
    // console.log("location.pathname", location.pathname);
    // console.log('targetPath', targetPath);
    if (location.pathname != targetPath) {
      dispatch(setRouteLoading(true))
    }
  }

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <NavLink to={"/"} tabIndex={-1} >
          <LogoSVG />
        </NavLink>
      </div>
      <nav className={styles.nav} id='navbar'>
        <div className={styles.logoLabel}>
          ACTION LIST v2
        </div>
        <ul>
          <li>
            <NavLink to={"/"} tabIndex={-1} className={e => e.isActive ? styles.active : ""} aria-label='Home' onClick={()=>handleClick("/")}>Home</NavLink>
          </li>
          <li>
            <NavLink to={"/about"} tabIndex={-1} className={e => e.isActive ? styles.active : ""} aria-label='About' onClick={()=>handleClick("/about")}>About</NavLink>
          </li>
          <li className={styles.settings}>
            <Settings />
          </li>
        </ul>
      </nav>
      {/* <div className={styles.logo}>
        <NavLink to={"/"} tabIndex={-1} >
          <LogoSVG />
        </NavLink>
      </div> */}
    </header>
  )
}

export default Navbar
