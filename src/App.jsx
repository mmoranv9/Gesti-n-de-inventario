import React, { useState } from 'react';
import ProductForm from './components/ProductForm';
import ProductTable from './components/ProductTable';
import CategoryFilter from './components/CategoryFilter';
import InventoryTotal from './components/InventoryTotal';
import './App.css';

function App() {
  const [productos, setProductos] = useState([
    { id: 1, nombre: "Monitor LG 24 pulgadas", precio: 185.50, categoria: "Tecnología" }
  ]);
  const [categoriaFiltrada, setCategoriaFiltrada] = useState('Todos');

  const handleAddProduct = (nuevoProducto) => {
    setProductos([...productos, nuevoProducto]);
  };

  const handleDeleteProduct = (id) => {
    setProductos(productos.filter(producto => producto.id !== id));
  };

  const costoTotalInventario = productos.reduce((acumulador, producto) => acumulador + producto.precio, 0);

  const productosFiltrados = productos.filter(producto => {
    if (categoriaFiltrada === 'Todos') return true;
    return producto.categoria === categoriaFiltrada;
  });

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Gestión de Inventario</h1>
      </header>

      <main className="app-content">
        <div className="left-column">
          <ProductForm onAddProduct={handleAddProduct} />
          <InventoryTotal total={costoTotalInventario} />
        </div>

        <div className="right-column card">
          <h2>Catálogo de Productos</h2>
          <CategoryFilter 
            selectedCategory={categoriaFiltrada} 
            onFilterChange={setCategoriaFiltrada} 
          />
          <ProductTable 
            productos={productosFiltrados} 
            onDeleteProduct={handleDeleteProduct} 
          />
        </div>
      </main>
    </div>
  );
}

export default App;
