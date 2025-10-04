import React from "react";

export default function ProductFilter({ categories, onFilter }) {
  return (
    <div className="flex gap-2 mb-4">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onFilter(cat)}
          className="px-3 py-1 border rounded hover:bg-gray-200"
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
