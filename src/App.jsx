import React, { useState, useEffect } from "react";
import "./App.css";


function createFetchTracker() {
  let attempts = 0;

  return function () {
    attempts++;
    return attempts;
  };
}

const trackFetch = createFetchTracker();



function ProductCard({ title, price, thumbnail, id }) {
  return (
    <div className="card">
      <img src={thumbnail} alt={title} className="img" />
      <h3>{title}</h3>
      <p>ID: {id}</p>
      <p>Price: ${price}</p>
    </div>
  );
}



function Skeleton() {
  return (
    <div className="card">
      <div className="skeleton-img"></div>
      <div className="skeleton-text"></div>
      <div className="skeleton-text"></div>
    </div>
  );
}



function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      console.log("Fetch attempt:", trackFetch());

      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();

        setProducts(data.products);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <div className="container">
      <h1>Product List</h1>

      {loading
        ? [1, 2, 3, 4].map((i) => <Skeleton key={i} />)
        : products.slice(0, 4).map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              title={p.title}
              price={p.price}
              thumbnail={p.thumbnail}
            />
          ))}
    </div>
  );
}

export default App;