import axios from "axios";
import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

function Admin() {
  const [products, setProducts] = useState([]);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [thumbnail, setThumbnail] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      alert("Access denied");
      window.location.href = "/login";
    }

    const storedProducts = localStorage.getItem("products");

    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      axios.get("https://dummyjson.com/products")
        .then(res => {
          localStorage.setItem("products", JSON.stringify(res.data.products));
          setProducts(res.data.products);
        });
    }
  }, []);

  // ADD PRODUCT FUNCTION
  const handleAddProduct = (e) => {
    e.preventDefault();

    if (!title || !price) {
      alert("Please fill required fields");
      return;
    }

    const newProduct = {
      id: Date.now(),
      title,
      price,
      category,
      thumbnail: thumbnail || "https://via.placeholder.com/150"
    };

    const updated = [...products, newProduct];
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));

    // Clear fields
    setTitle("");
    setPrice("");
    setCategory("");
    setThumbnail("");
  };

  const handleDelete = (id) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };

  return (
    <>
      <Header />

      <div className="admin-container">
        <h2 className="admin-title">✨ Admin Panel</h2>

        {/* ADD PRODUCT FORM */}
        <form onSubmit={handleAddProduct} className="admin-form">
          <h3>Add New Product</h3>
          <div className="form-group">
            <input
              type="text"
              placeholder="Product Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <input
              type="number"
              placeholder="Price (₹)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              placeholder="Image URL"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
            />
          </div>

          <button type="submit">
            ➕ Add Product
          </button>
        </form>

        {/* PRODUCTS DISPLAY */}
        <div className="admin-products-section">
          {products.length > 0 ? (
            <>
              <h2 className="admin-products-title">📦 Product Inventory</h2>
              <div className="admin-products-grid">
                {products.map((p) => (
                  <div className="admin-product-card" key={p.id}>
                    <img src={p.thumbnail} alt={p.title} />
                    <h3>{p.title}</h3>
                    {p.category && <span className="category">{p.category}</span>}
                    <p>₹{p.price}</p>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDelete(p.id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="admin-empty-state">
              <p>No products available. Add one to get started! 🚀</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Admin;