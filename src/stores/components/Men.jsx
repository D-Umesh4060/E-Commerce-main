
import React from 'react'
import { menData } from '../data/men'
import { Link } from 'react-router-dom'

const Men = () => {

    const firstFiveImages = menData.slice(0,5)

  return (
    <>
     <div className="proTitle">
        <h2>Men Fashion</h2>
      </div>
    <div className='proSection'>
         {
             firstFiveImages.map((item)=>{
                 return(
                     <div className='imgBox'>
                      <Link to='/men'>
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

export default Men