import React from 'react';
import { useAuth0 } from "@auth0/auth0-react";
import Profile from './Profile';
import LogoutButton from './LogoutButton';

const Navbar = () => {
    const { isAuthenticated } = useAuth0();

    return (
        <nav className="navbar">
            <h1>Mi App</h1>
            <ul>
                <li><a href="#">Inicio</a></li>
                <li><a href="#">Perfil</a></li>
                <li><a href="#">Ajustes</a></li>
            </ul>
            {isAuthenticated && (
                <div className="navbar-user">
                    <Profile />
                    <LogoutButton />
                </div>
            )}
        </nav>
    );
};

export default Navbar;
