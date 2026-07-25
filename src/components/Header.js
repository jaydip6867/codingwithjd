import { CiSearch } from "react-icons/ci";
import "./Header.css";
import { FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

function Header({ toggleSidebar }) {
    return (
        <header className="header">
            <button className="menuBtn" onClick={toggleSidebar}>☰</button>
            <div className="brand"><Link to={'/'}>Coding With JD</Link></div>
            <div className="searchBox">
                <CiSearch fill="#fff" />
                <input placeholder="Search tutorials..." />
            </div>
            <div className="right">
                <div className="profile">
                    <FaUser fill="#fff" />
                </div>
            </div>
        </header>
    )
}

export default Header;