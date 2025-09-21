import React, { useEffect, useState } from 'react'
import "./style.css";
import Button from '../Button/Button';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [showProducts, setShowProducts] = useState(false);
  const [loading, setLoading] = useState(false);

  function getAllProducts() {
    setLoading(true); 
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setProducts(data))
      .finally(() => setLoading(false)); 
  }

  useEffect(() => {
    if (showProducts) {
      getAllProducts();
    }
  }, [showProducts]);

  return (
    <div>
      <h1>Products</h1>
      {!showProducts ? (
        <Button onClick={() => setShowProducts(true)} title='Bosing'/>
      ) : loading ? (
        <div className="loader"></div> 
      ) : (
        <ol>
          {products.map((product) => (
            <li key={product.id}>
              <h2>{product.title}</h2>
              <p>{product.description}</p>
              <img src={product.image} width={200} height={200} alt={product.title} />
              <span>Rating: {product.rating.rate}</span>
            </li>
          ))}
        </ol>
      )}

      
    </div>
  )
}

export default Products;
