import { BsFiletypeJson } from "react-icons/bs";
import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import { FaReact } from "react-icons/fa";

function Sidebar({ open, closeSidebar }) {

    return (
        <>
            {
                open &&
                <div
                    className="overlay"
                    onClick={closeSidebar}
                ></div>
            }
            <aside className={`sidebar ${open ? "show" : ""}`} >
                <h2>
                    <FaReact /> React Hooks
                </h2>
                <NavLink
                    to="/react-UseState"
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                        isActive
                            ? "sidebarLink active"
                            : "sidebarLink"
                    }
                >
                    <div className="lesson">
                        React UseState
                    </div>
                </NavLink>
                <NavLink
                    to="/react-UseEffect"
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                        isActive
                            ? "sidebarLink active"
                            : "sidebarLink"
                    }
                >
                    <div className="lesson">
                        React UseEffect
                    </div>
                </NavLink>
                <NavLink
                    to="/react-formdata"
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                        isActive
                            ? "sidebarLink active"
                            : "sidebarLink"
                    }
                >
                    <div className="lesson">
                        React formdata
                    </div>
                </NavLink>
                <h2>
                    <BsFiletypeJson /> JSON Server
                </h2>
                <NavLink
                    to="/json-server"
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                        isActive
                            ? "sidebarLink active"
                            : "sidebarLink"
                    }
                > <div className="lesson">
                        JSON Server
                    </div>
                </NavLink>
                <NavLink
                    to="/json-api"
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                        isActive
                            ? "sidebarLink active"
                            : "sidebarLink"
                    }
                >
                    <div className="lesson">
                        JSON API
                    </div>
                </NavLink>
                <NavLink
                    to="/react-json-api"
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                        isActive
                            ? "sidebarLink active"
                            : "sidebarLink"
                    }
                >
                    <div className="lesson">
                        React JSON API
                    </div>
                </NavLink>
            </aside>
        </>
    )
}

export default Sidebar;