import React from 'react'
import { computerData } from '../data/computers'
import { Link } from 'react-router-dom'

const Computersb = () => {
    return (
        <>
            <div className='below-Section'>
                {computerData.map((item) => {
                    return (
                        <div>

                            <Link to={`/computers/${item.id}`}>
                                <div className="below-pageImg">
                                    <img src={item.image} alt="" />
                                </div>
                            </Link>
                            <div className='below-proDetials'>
                                <div className="below-proModel">
                                    {item.company}, {item.model}
                                </div>
                                <div className="below-proPrice">
                                    <p>₹ {item.price}/-</p>
                                </div>
                            </div>
                        </div>
                    )
                })}

            </div>
        </>
    )
}

export default Computersb