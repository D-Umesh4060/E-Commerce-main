import React from 'react'
import { mobileData } from '../data/mobiles'
import { Link } from 'react-router-dom'

const Mobilesb = () => {
    return (
        <>
            <div className='below-Section'>
                {mobileData.map((item) => {
                    return (
                        <div>

                            <Link to={`/mobiles/${item.id}`}>
                                <div className="below-pageImg">
                                    <img src={item.image} alt="" />
                                </div>
                            </Link>
                            <div className="below-proModel">
                                {item.company}, {item.model}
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

export default Mobilesb