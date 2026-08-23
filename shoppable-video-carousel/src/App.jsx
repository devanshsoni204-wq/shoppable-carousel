// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// src/App.jsx

import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Classic T-Shirt",
    price: 999,
    originalPrice: 1499,
    thumbnail:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    variants: [
      {
        name: "Black",
        color: "#111111",
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
      },
      {
        name: "White",
        color: "#ffffff",
        image:
          "https://images.unsplash.com/photo-1583743814966-8936f37f4e2a?w=800",
      },
      {
        name: "Blue",
        color: "#2563eb",
        image:
          "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800",
      },
    ],
  },
  {
    id: 2,
    name: "Premium Sneakers",
    price: 1999,
    originalPrice: 2999,
    thumbnail:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    variants: [
      {
        name: "Red",
        color: "#dc2626",
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      },
      {
        name: "White",
        color: "#ffffff",
        image:
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
      },
      {
        name: "Black",
        color: "#111111",
        image:
          "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800",
      },
    ],
  },
  {
    id: 3,
    name: "Classic Watch",
    price: 2499,
    originalPrice: 3999,
    thumbnail:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500",
    variants: [
      {
        name: "Black",
        color: "#111111",
        image:
          "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800",
      },
      {
        name: "Brown",
        color: "#92400e",
        image:
          "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800",
      },
    ],
  },
  {
    id: 4,
    name: "Leather Backpack",
    price: 1499,
    originalPrice: 2499,
    thumbnail:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    variants: [
      {
        name: "Brown",
        color: "#92400e",
        image:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
      },
      {
        name: "Black",
        color: "#111111",
        image:
          "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
      },
    ],
  },
  {
    id: 5,
    name: "Sunglasses",
    price: 799,
    originalPrice: 1299,
    thumbnail:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
    variants: [
      {
        name: "Black",
        color: "#111111",
        image:
          "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
      },
      {
        name: "Brown",
        color: "#78350f",
        image:
          "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800",
      },
    ],
  },
  {
    id: 6,
    name: "Denim Jacket",
    price: 1799,
    originalPrice: 2999,
    thumbnail:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
    variants: [
      {
        name: "Blue",
        color: "#2563eb",
        image:
          "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
      },
      {
        name: "Black",
        color: "#111111",
        image:
          "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=800",
      },
    ],
  },
];

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [showVariants, setShowVariants] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [cart, setCart] = useState([]);

  const openProduct = (product) => {
    setSelectedProduct(product);
    setSelectedVariant(product.variants[0]);
    setShowVariants(false);
    setIsMuted(true);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setSelectedVariant(null);
    setShowVariants(false);
  };

  const currentIndex = selectedProduct
    ? products.findIndex((product) => product.id === selectedProduct.id)
    : -1;

  const goToNext = () => {
    if (currentIndex === -1) return;

    const nextIndex = (currentIndex + 1) % products.length;
    const nextProduct = products[nextIndex];

    setSelectedProduct(nextProduct);
    setSelectedVariant(nextProduct.variants[0]);
    setShowVariants(false);
  };

  const goToPrevious = () => {
    if (currentIndex === -1) return;

    const previousIndex =
      (currentIndex - 1 + products.length) % products.length;

    const previousProduct = products[previousIndex];

    setSelectedProduct(previousProduct);
    setSelectedVariant(previousProduct.variants[0]);
    setShowVariants(false);
  };

  const addToCart = () => {
    if (!selectedProduct || !selectedVariant) return;

    const cartItem = {
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      variant: selectedVariant.name,
      price: selectedProduct.price,
    };

    setCart((prevCart) => [...prevCart, cartItem]);

    alert(`${selectedProduct.name} - ${selectedVariant.name} added to cart`);
  };

  const discount = selectedProduct
    ? Math.round(
        ((selectedProduct.originalPrice - selectedProduct.price) /
          selectedProduct.originalPrice) *
          100
      )
    : 0;

  return (
    <div className="app">
      <header className="header">
        <h1>Watch & Buy</h1>
        <p>Shop products directly from the video</p>
      </header>

      <main>
        <section className="carousel-section">
          <div className="section-heading">
            <h2>Featured Products</h2>
            <span>{products.length} Products</span>
          </div>

          <div className="carousel">
            {products.map((product) => (
              <div
                className="video-card"
                key={product.id}
                onClick={() => openProduct(product)}
              >
                <div className="thumbnail-container">
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="thumbnail"
                  />

                  <div className="play-button">▶</div>

                  <div className="video-label">VIDEO</div>
                </div>

                <div className="card-info">
                  <h3>{product.name}</h3>

                  <div className="price-row">
                    <strong>₹{product.price}</strong>
                    <span>₹{product.originalPrice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {cart.length > 0 && (
          <div className="cart-counter">
            🛒 Cart: {cart.length}
          </div>
        )}
      </main>

      {selectedProduct && selectedVariant && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="video-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedVariant.image}
              alt={selectedProduct.name}
              className="modal-video"
            />

            <div className="dark-overlay"></div>

            <button className="close-button" onClick={closeModal}>
              ×
            </button>

            <button
              className="mute-button"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? "🔇" : "🔊"}
            </button>

            <button
              className="navigation-button previous"
              onClick={goToPrevious}
            >
              ‹
            </button>

            <button className="navigation-button next" onClick={goToNext}>
              ›
            </button>

            <div className="video-content">
              <div className="fake-video-indicator">
                {isMuted ? "🔇 Muted" : "🔊 Sound On"}
              </div>

              <div className="product-overlay-card">
                <img
                  src={selectedVariant.image}
                  alt={selectedProduct.name}
                  className="product-image"
                />

                <div className="product-details">
                  <h2>{selectedProduct.name}</h2>

                  <div className="product-price">
                    <strong>₹{selectedProduct.price}</strong>
                    <del>₹{selectedProduct.originalPrice}</del>
                    <span>{discount}% OFF</span>
                  </div>

                  <button
                    className="variant-button"
                    onClick={() => setShowVariants(!showVariants)}
                  >
                    Color: {selectedVariant.name}
                    <span>{showVariants ? "▲" : "▼"}</span>
                  </button>

                  {showVariants && (
                    <div className="variant-picker">
                      <p>Select Color</p>

                      <div className="variants">
                        {selectedProduct.variants.map((variant) => (
                          <button
                            key={variant.name}
                            className={`variant ${
                              selectedVariant.name === variant.name
                                ? "active"
                                : ""
                            }`}
                            onClick={() => {
                              setSelectedVariant(variant);
                              setShowVariants(false);
                            }}
                          >
                            <span
                              className="color-circle"
                              style={{
                                backgroundColor: variant.color,
                              }}
                            ></span>

                            {variant.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <button className="add-cart-button" onClick={addToCart}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="video-counter">
              {currentIndex + 1} / {products.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;