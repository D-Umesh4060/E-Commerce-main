import React from "react";

import { computerData } from "../data/computers";
import { Link } from "react-router-dom";

const Computers = () => {
  const firstFiveImages = computerData.slice(0, 5);

  return (
    <>
      <div className="proTitle">
        <h2>Computers</h2>
      </div>
      <div className="proSection">
      {firstFiveImages.map((item) => {
        return (
          <div className="imgBox">
            <Link to='/computers'>
            <img className="proImage" src={item.image} alt="" />
            <div className="info">
                            <p className='info-com'>{item.company},{item.model}</p>
                            <p className="info-price">₹ {item.price}/-</p>
                        </div>
            </Link>
          </div>
        );
      })}
      </div>
    </>
  );
};

export default Computers;
