import React from 'react'
import {Link} from 'react-router-dom'
import RestaurantFood from '../assets/restauranfood.jpg'
function CallToAction(){
    return(
        <section className='hero-section'>
            <div className='container grid-2'>
                <div className='hero-content'>
                    <h1>Little Lemon</h1>
                    <h2>Chicago</h2>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, with additional placeholder variations available in the source text.
                    </p>
                    <Link to='/booking'>
                        <button className='btn-primary' aria-label="On Click">Reserve a Table</button>
                    </Link>
                </div>
                <div className='hero-image'>
                    <img src={RestaurantFood} alt='Waiter holding food' />
                </div>
            </div>
        </section>
    )
}
export default CallToAction;