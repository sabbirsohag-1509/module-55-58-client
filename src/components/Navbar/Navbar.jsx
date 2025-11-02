import React, { useContext } from "react";
import { NavLink, Link } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import userImg from "../../assets/thumb-profile.png";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);

  const handleLogOut = () => {
    signOutUser()
      .then(result => {
      alert('Logout Successfully', result)
      })
      .catch(error => {
        console.log(error);
    })
}

  const links = (
    <>
      <li>  <NavLink to="/">Home</NavLink> </li>
      <li> <NavLink to="/allProducts">All Product</NavLink></li>

      {
        user && <>
          <li> <NavLink to="/myProducts">My Products</NavLink></li>
          <li> <NavLink to="/myBids">My Bids</NavLink></li>
          <li> <NavLink to="/createProducts">Create Products</NavLink></li>
        </>
      }
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      <div className="navbar-start">
        <Link className="btn btn-ghost text-2xl font-bold">
          Smart<span className="text-primary">Deals</span>
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      <div className="navbar-end space-x-2">
        {user ? (
        
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img src={userImg} alt="User" />
              </div>
            </label>
            <ul
              tabIndex={0}
              className="mt-3 p-2 shadow menu menu-compact dropdown-content bg-base-100 rounded-box w-52"
            >
              <li>
                <Link>Profile</Link>
              </li>
              <li>
                <Link onClick={handleLogOut}>Logout</Link>
              </li>
            </ul>
          </div>
        ) : (
          <>
            <NavLink
              to="/register"
              className={({ isActive }) =>
                `border px-4 py-1.5 text-sm rounded-md transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white border-transparent shadow-md"
                    : "border-gray-300 text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              Register
            </NavLink>

            <NavLink
              to="/login"
              className={({ isActive }) =>
                `border px-4 py-1.5 text-sm rounded-md transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white border-transparent shadow-md"
                    : "border-gray-300 text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              LogIn
            </NavLink>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
