import React  from "react";
import NavImage from '../assets/isbonline_logo_navbar.png';
import bell from '../assets/notification_bell_icon.svg'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import User from '../assets/avtar2.svg';
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Logout } from "../features/login";
import { useSelector } from "react-redux";
const Navbar = () =>{
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const token = localStorage.getItem("Token");
    const isLoggedIn = localStorage.getItem("isLoggedIn");
        const handleLogut = ()=>{
            dispatch(Logout());
            navigate('/');
        }
;    return (<>
     <nav className="navbar navbar-expand-lg navbar-light  py-2 px-3 border border-light bg-white position-relative shadow-sm " style={{zIndex:3000}} >
    <div className="container-fluid">
    <img className="navbar-brand" src={NavImage} width="150px" height="45x" alt="Logo" />

  {isLoggedIn && token && (
    <div>
    <div className="position-absolute start-50 translate-middle-x">
      <ul className="navbar-nav d-flex flex-row">
        <li className="nav-item mx-3">
          <Link className="nav-link" to="/dashBoard" style={{fontWeight:"bold"}}>Dashboard</Link>
        </li>
        <li className="nav-item mx-3">
          <Link className="nav-link" to="#" style={{fontWeight:"bold"}}>Learning Tracks</Link>
        </li>
      </ul>
    </div>
    <div className="d-flex align-items-center ms-auto">
      <button
        type="button"
        style={{
          backgroundColor: "#057092",
          height: "45px",
          width: "70px",
          borderRadius: "8px",
          border: "none",
          color: "white",
          marginRight: "15px"
        }}
        onClick={handleLogut}
      >
        Logout
      </button>
      <div
      >
        <img src={bell} height="38px" width="60px" alt="image not found"/>
      </div>
      <div>
        <img src={User} height="50px" width="70px"  alt="image is not there"/>
      </div>
    </div>
    </div>
)}
  </div>
</nav>
     </>)
}
export default Navbar;