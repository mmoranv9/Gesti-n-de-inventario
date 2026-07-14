import React from 'react';

const CategoryFilter = ({ selectedCategory, onFilterChange }) => {
  return (
    <div className="filter-container">
      <label htmlFor="filter-select">Filtrar por Categoría: </label>
      <select
        id="filter-select"
        value={selectedCategory}
        onChange={(e) => onFilterChange(e.target.value)}
        className="filter-select"
      >
        <option value="Todos">Todos</option>
        <option value="Tecnología">Tecnología</option>
        <option value="Oficina">Oficina</option>
        <option value="Hogar">Hogar</option>
        <option value="Alimentos">Alimentos</option>
        <option value="Otra">Otra</option>
      </select>
    </div>
  );
};

export default CategoryFilter;

