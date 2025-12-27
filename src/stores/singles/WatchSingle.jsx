import React from "react";
import { watchData } from "../data/watch";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

import { useCart } from "../context/CartContext";
import Watchb from "../belowcart/Watchb";
import Computersb from "../belowcart/Computersb";
import Mobilesb from "../belowcart/Mobilesb";

const WatchSingle = () => {
  const { id } = useParams();

  const { addToCart, cartItems } = useCart()

  const product = watchData.find((item) => item.id === id);

  return (
    <>
      <Navbar />
      <div className="ind-section">
        <div className="ind-image">
          <img src={product.image} alt="" />
        </div>
        <div className="ind-details space">
          <div className="ind-company">
            <h2>{product.brand}</h2>
          </div>
          <div className="ind-model space">
            <h3>{product.model}</h3>
          </div>
          <div className="ind-price space">
            <h2>₹ {product.price}/-</h2>
          </div>
          <div className="ind-desc space">
            <p>{product.description}</p>
          </div>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
          <button className="btn">Buy ₹ {product.price}/-</button>
        </div>

      </div>
      <div>
        <Watchb />
        <Computersb />
        <Mobilesb />
      </div>
    </>
  );
};

export default WatchSingle;
