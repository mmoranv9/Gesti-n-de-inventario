import React from 'react';

const ProductTable = ({ productos, onDeleteProduct }) => {
  const handleEliminar = (id, nombre) => {
    const seguro = window.confirm(`¿Está seguro de que desea eliminar el producto "${nombre}"?`);
    if (seguro) {
      onDeleteProduct(id);
    }
  };

  return (
    <div className="table-container">
      {productos.length === 0 ? (
        <p className="no-products">No hay productos en esta categoría.</p>
      ) : (
        <table className="product-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Categoría</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td>{producto.nombre}</td>
                <td>${producto.precio.toFixed(2)}</td>
                <td><span className="badge">{producto.categoria}</span></td>
                <td>
                  <button
                    onClick={() => handleEliminar(producto.id, producto.nombre)}
                    className="btn btn-danger"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ProductTable;
