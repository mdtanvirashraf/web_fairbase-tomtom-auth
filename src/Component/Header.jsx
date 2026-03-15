import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {
    return (
        <div className='my-3'>
            <NavLink to="/" className={({ isActive }) => isActive ? "mx-3 border-3 rounded-3xl p-2 bro bg-blue-700 text-white" : "mx-3 border-3 rounded-3xl p-2 bro"}>Home</NavLink>

            <NavLink to="/about" className={({ isActive }) => isActive ? "mx-3 border-3 rounded-3xl p-2 bro bg-blue-700 text-white" : "mx-3 border-3 rounded-3xl p-2 bro"}>About</NavLink>

            <NavLink to='/app' className={({ isActive }) => isActive ? "mx-3 border-3 rounded-3xl p-2 bro bg-blue-700 text-white" : "mx-3 border-3 rounded-3xl p-2 bro"}>App</NavLink>

            <NavLink to='/login' className={({ isActive }) => isActive ? "mx-3 border-3 rounded-3xl p-2 bro bg-blue-700 text-white" : "mx-3 border-3 rounded-3xl p-2 bro"}>Log In</NavLink>


        </div>
    );
};

export default Header;