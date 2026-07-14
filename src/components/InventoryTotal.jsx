import React from 'react';

const InventoryTotal = ({ total }) => {
  return (
    <div className="total-container card">
      <h3>Costo Total del Inventario</h3>
      <p className="total-amount">${Number(total).toFixed(2)}</p>
    </div>
  );
};

export default InventoryTotal;

