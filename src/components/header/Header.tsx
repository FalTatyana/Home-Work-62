import { NavLink } from "react-router-dom"
import './Header.css'

const Header = () => {
    return (
        <header className="headerWrapper">
            <div className="navLogo">
                <NavLink className='linkLogo' to={"/"}>Frontend <br/> Servival</NavLink>
            </div>
            <div className="navigator">
                <NavLink className='navLink' to={"/"}>Главная</NavLink>
                <NavLink className='navLink' to={"/fears"}>Страхи</NavLink>
                <NavLink className='navLink' to={"/reallity"}>Реальность</NavLink>
                <NavLink className='navLink' to={"/plan"}>План действий</NavLink>
            </div>
        </header>
    )
}

export default Header