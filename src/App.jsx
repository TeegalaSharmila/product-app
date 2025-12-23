import { useState, useEffect } from "react";
import productsData from "./data/products.json";
import ProductList from "./components/ProductList";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";

export default function App() {
  const [products, setProducts] = useState(productsData);
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);

  //  Debounced search (500ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  //  Filter products by name
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  //  Pagination
  const start = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    start,
    start + itemsPerPage
  );

  //  Add product
  const addProduct = (product) => {
    setProducts(prev => [...prev, product]);
  };

  //  Update product
  const updateProduct = (updatedProduct) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === updatedProduct.id ? updatedProduct : p
      )
    );
    setEditingProduct(null);
  };

  //  Delete product
  const deleteProduct = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirmDelete) return;

    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="container">
      <h1>Product Management</h1>

      {/*  Top Bar */}
      <div className="top-bar">
        <SearchBar value={search} onChange={setSearch} />

        <div className="actions">
          <button
            disabled={view === "list"}
            onClick={() => setView("list")}
          >
            List View
          </button>

          <button
            disabled={view === "card"}
            onClick={() => setView("card")}
          >
            Card View
          </button>

          <button onClick={() => setEditingProduct({})}>
            Add Product
          </button>
        </div>
      </div>

      {/*  Add / Edit Form */}
      {editingProduct && (
        <ProductForm
          product={editingProduct}
          onAdd={addProduct}
          onUpdate={updateProduct}
          onCancel={() => setEditingProduct(null)}
        />
      )}

      {/*  Product Views */}
      {view === "list" ? (
        <ProductList
          products={paginatedProducts}
          onEdit={setEditingProduct}
          onDelete={deleteProduct}
        />
      ) : (
        <ProductCard
          products={paginatedProducts}
          onEdit={setEditingProduct}
          onDelete={deleteProduct}
        />
      )}

      {/*  Pagination */}
      <Pagination
        total={filteredProducts.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
