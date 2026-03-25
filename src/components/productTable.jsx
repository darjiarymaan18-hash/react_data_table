import React, { useState } from "react";
import "./productTable.css";   

const productData = [
  { id: 1, name: "laptop", price: 50000, category: "Electronics" },
  { id: 2, name: "phone", price: 20000, category: "Electronics" },
  { id: 3, name: "Shoes", price: 3000, category: "Fashion" },
  { id: 4, name: "watch", price: 5000, category: "Accessories" },
  { id: 5, name: "Bag", price: 1500, category: "Fashion" }
];
  
function ProductTable() {
  const [products, setProducts] = useState(productData);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");


  const filteredData = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSort = () => {
    const sorted = [...filteredData].sort((a, b) =>
      sortOrder === "asc" ? a.price - b.price : b.price - a.price
    );

    setProducts(sorted);
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  return (
    <div className="container">

      <input 
        type="text"
        placeholder="Search product..." 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input" 
      />

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th onClick={handleSort} style={{ cursor: "pointer" }}>
              Price {sortOrder === "asc" ? "" : ""}
            </th>
            <th>Category</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td className="price-text">{item.price}</td>
              <td>{item.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;