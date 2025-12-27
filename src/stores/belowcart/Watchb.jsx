import React from 'react'
import { watchData } from '../data/watch'
import { Link } from 'react-router-dom'


const Watchb = () => {
return (
        <>
            <div className='below-Section'>
                {watchData.map((item) => {
                    return (
                        <div>

                            <Link to={`/watch/${item.id}`}>
                                <div className="below-pageImg">
                                    <img src={item.image} alt="" />
                                </div>
                            </Link>
                            <div className="below-proModel">
                                {item.brand}, {item.model}
                            </div>
                            <div className="below-proPrice">
                                <p>₹ {item.price}/-</p>
                            </div>
                        </div>
                    )
                })}

            </div>
        </>
    )
}


export default Watchb