import React, { useState } from 'react';

const ProductForm = ({ onAddProduct }) => {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [categoria, setCategoria] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validaciones
    if (!nombre.trim() || !precio || !categoria) {
      setError('Por favor, complete todos los campos del formulario.');
      return;
    }

    const precioNumerico = parseFloat(precio);
    if (isNaN(precioNumerico)) {
      setError('El precio debe ser un valor numérico válido.');
      return;
    }

    if (precioNumerico <= 0) {
      setError('El precio debe ser un número mayor a cero.');
      return;
    }

    const nuevoProducto = {
      id: Date.now(),
      nombre: nombre.trim(),
      precio: precioNumerico,
      categoria
    };

    onAddProduct(nuevoProducto);

    setNombre('');
    setPrecio('');
    setCategoria('');
  };

  return (
    <div className="card form-container">
      <h2>Registrar Nuevo Producto</h2>
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nombre">Nombre del Producto:</label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej. Monitor LG 24 pulgadas"
          />
        </div>

        <div className="form-group">
          <label htmlFor="precio">Precio ($):</label>
          <input
            type="number"
            id="precio"
            step="0.01"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            placeholder="Ej. 185.50"
          />
        </div>

        <div className="form-group">
          <label htmlFor="categoria">Categoría:</label>
          <select
            id="categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="">-- Seleccione una Categoría --</option>
            <option value="Tecnología">Tecnología</option>
            <option value="Oficina">Oficina</option>
            <option value="Hogar">Hogar</option>
            <option value="Alimentos">Alimentos</option>
            <option value="Otra">Otra</option>
          </select>
        </div>

        <button type="submit" className="btn btn-success">Guardar Producto</button>
      </form>
    </div>
  );
};

export default ProductForm;
