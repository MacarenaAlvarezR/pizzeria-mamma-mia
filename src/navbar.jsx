import React from "react";

const Navbar = () => {
    const total = 25000;
    const token = false; 

    const formatPrice = (value) => value.toLocaleString("es-CL");

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">🍕Pizzería MammaMia</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <a className="nav-link active" href="#"> Home</a>
                        </li>
                        {token ? (
                            <>
                                <li className="nav-item">
                                    <a className="nav-link" href="#"> Profile</a>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <a className="nav-link" href="#"> Login</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#"> Register</a>
                                </li>
                            </>
                        )}
                        <li className="nav-item">
                            <button className="btn btn-info ms-2 text-white">🛒 Total: ${formatPrice(total)}</button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
