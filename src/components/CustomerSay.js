import React from 'react'
import {Link} from 'react-router-dom'
import Character1 from '../assets/Character1.jpeg'
import Character2 from '../assets/Character2.jpeg'
import Character3 from '../assets/Character3.jpeg'
import Character4 from '../assets/Character4.jpeg'

const initialTestimonials=[
    {
        id:1,
        rating:'5 ★',
        name:'Mark',
        image:Character1,
        review:'The food was exceptional. The atmosphere was great'
    },
    {
        id:2,
        rating:'4 ★',
        name:'Linda Jay',
        image:Character2,
        review:'The food was great'
    },
    {
        id:3,
        rating:'3 ★',
        name:'Carla Stevens',
        image:Character3,
        review:'The atmosphere was good'
    },
    {
        id:4,
        rating:'2 ★',
        name:'Jing Scott',
        image:Character4,
        review:'The food was alright'
    }
]
function CustomerSay(){
    const [testimonials,setTestimonials]=useState(initialTestimonials);
    return(
        <section className='testimonials-section'>
            <div className='container'>
                <h2>Testimonials</h2>
                <div className='grid-4'>
                    {testimonials.map((item)=>{
                        <article key={item.id} className='testimonial-card'>
                            <div className='testimonial-rating'>{item.rating}</div>
                            <div className='testimonial-content'>
                                <img src={item.image} alt={item.name} />
                                <h3>{item.name}</h3>
                            </div>
                            <p>{item.review}</p>
                        </article>
                    })}
                </div>
            </div>
        </section>
    )
}
export default CustomerSay;