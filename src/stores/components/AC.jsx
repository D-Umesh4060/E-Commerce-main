import React from "react";
import { acData } from "../data/ac";
import { Link } from "react-router-dom";

const AC = () => {
  const firstFiveImages = acData.slice(0, 5);

  return (
    <>
      <div className="proTitle">
        <h2>Air Condition</h2>
      </div>
      <div className="proSection">
        {firstFiveImages.map((item) => {
          return (
            <div className="imgBox">
              <Link to='/ac'>
              <img className="proImage" src={item.image} alt="" />
              <div className="info">
                            <p className='info-com'>{item.company},{item.model}</p>
                            <p className="info-price">₹{item.price}/-</p>
                        </div>
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default AC;
