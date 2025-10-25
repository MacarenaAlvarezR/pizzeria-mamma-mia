import React from "react";

const CardPizza = ({ nombre, precio, ingredientes, img }) => {
    return (
        <div className="col-md-4 mb-4">
            <div className="card h-100 shadow">
                <img
                    src={img}
                    className="card-img-top"
                    alt={nombre}
                    style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                    <h5 className="card-title">{nombre}</h5>
                    <hr></hr>
                    <p className="card-text text-center ">Ingredientes</p>
                    <p>🍕{ingredientes.join(", ")}</p>
                    <hr></hr>
                    <p className="card-text text-center">
                        <strong>Precio: ${precio.toLocaleString()}</strong>
                    </p>
                    <div className="btn-va">
                    <button className="btn btn-secondary w-10 m-2 ">Ver más</button>
                        <button className="btn btn-primary w-10 m-2">Añadir</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardPizza;
