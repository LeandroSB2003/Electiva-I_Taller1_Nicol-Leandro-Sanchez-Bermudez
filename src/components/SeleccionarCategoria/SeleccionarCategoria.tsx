import React from "react";
import './SeleccionarCategoria.css';
import { useState, useEffect } from "react";

interface Producto {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
}

const SeleeccionarCategoria = () => {

  const [productos, setProductos] = useState<Producto[]>([]);
  const [categoria, setCategoria] = useState<string>("all");

  useEffect(() => {

    const obtenerProductos = async () => {
      const response = await fetch("https://fakestoreapi.com/products")
      const data = await response.json()
      setProductos(data)
    }

    obtenerProductos()

  }, [])

  let productosFiltrados;

    if (categoria === "all") {
      productosFiltrados = productos;
    } else {
      productosFiltrados = productos.filter((p) => p.category === categoria);
    }

  return (

    <>

      <center><h2 className="Productos">Productos</h2></center>

      <div className="filtro">
      <span>FILTRAR</span>

      <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      >
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="7" y1="12" x2="17" y2="12" />
      <line x1="10" y1="18" x2="14" y2="18" />
      </svg>


      <select
      className="selectFiltro"
      onChange={(e) => setCategoria(e.target.value)}
      >
      <option value="all">Todos</option>
      <option value="men's clothing">Men</option>
      <option value="women's clothing">Women</option>
      <option value="jewelery">Jewelery</option>
      <option value="electronics">Electronics</option>
      </select>
      </div>

      <div className="contenedor-productos">
      {productosFiltrados.map((producto) => (
      <div className="card" key={producto.id}>
      <img src={producto.image} width="100" className="imagen"/>
          <div className="overlay">
          <p>{producto.title}</p>
          <p>{producto.category}</p>
          <p>${producto.price}</p>
          </div>   
        </div>
      ))}
      </div>
    </>

  )
}

export default SeleeccionarCategoria;