import React from 'react'
import { tvData } from '../data/tv'
import { Link } from 'react-router-dom'

const TV = () => {
  const firstFiveImages = tvData.slice(0,5)
  
    return (
     <>
      <div className="proTitle">
          <h2>TV's</h2>
        </div>
     <div className='proSection'>
          {
              firstFiveImages.map((item)=>{
                  return(
                      <div className='imgBox'>
                          <Link to={`/tvs/${item.id}`}>
                          <img className='proImage' src={item.image} alt="" />
                          <div className="info">
                              <p className='info-com'>{item.brand},{item.model}</p>
                              <p className="info-price">₹{item.price}/-</p>
                          </div>
                     </Link>
                      </div>
                  )
              })
          }
      </div>
      
     
     </>
    )
  }

export default TV