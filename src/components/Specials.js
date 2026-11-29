import React from 'react'
import {Link} from 'react-router-dom'
import GreekSalad from '../assets/greek salad.jpg'
import Bruschetta from '../assets/bruchetta.svg'
import LemonDessert from '../assets/lemon dessert.jpg'
import {useState} from 'react'

const initialSpecials=[
    {
        id:1,
        title:'Greek Salad',
        price:'$12.99',
        description:'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
        image:GreekSalad
    },
    {
        id:2,
        title:'Bruchetta',
        price:'$5.59',
        description:'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
        image:Bruschetta
    },
    {
        id:3,
        title:'Lemon Dessert',
        price:'$5.00',
        description:'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
        image:LemonDessert
    }
]
function Specials(){
    const [special] = useState(initialSpecials);
    return(
        <section className='specials-section'>
            <div className='container'>
                <div className='specials-header'>
                    <h2>Specials</h2>
                    <Link to='/menu'>
                        <button className='btn-primary' aria-label="On Click">Online Menu</button>
                    </Link>
                </div>
                <div className='grid-3'>
                    {special.map((item)=>
                        <article key='item.id' className='specials-card'>
                            <img src={item.image} alt={item.title} />
                            <div className="special-card-body">
                                <div className="special-card-title">
                                    <h3>{item.title}</h3>
                                    <span className='special-price'>{item.price}</span>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                                <div className='special-card-footer'>
                                    <Link to='/order-online'>Order a Delivery</Link>
                                </div>
                            </div>
                        </article>
                    )}
                </div>
            </div>
        </section>
    )
}
export default Specials;