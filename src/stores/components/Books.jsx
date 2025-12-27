import React from 'react'
import { booksData } from '../data/books'
import { Link } from 'react-router-dom'

const Books = () => {
 const firstFiveImages = booksData.slice(0,5)
 
   return (
    <>
     <div className="proTitle">
         <h2>Books</h2>
       </div>
    <div className='proSection'>
         {
             firstFiveImages.map((item)=>{
                 return(
                     <div className='imgBox'>
                         <Link to='/mobiles'>
                         <img className='proImage' src={item.image} alt="" />
                         <div className="info">
                             <p className='info-com'>{item.title},{item.author}</p>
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

export default Books