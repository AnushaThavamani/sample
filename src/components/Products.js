import React from 'react';

const Products = () => {
  const sampleProducts = [
    { id: 1, name: 'Product 1', price: 10.99 },
    { id: 2, name: 'Product 2', price: 15.49 },
    { id: 3, name: 'Product 3', price: 20.00 },
  ];

  return (
    <div>
      <h2>Featured Products</h2>
      <div className="products">
        {sampleProducts.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;