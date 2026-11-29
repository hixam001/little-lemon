import React from 'react'
import Character1 from '../assets/Character1.jpeg'
import Character2 from '../assets/Character2.jpeg'
import Character3 from '../assets/Character3.jpeg'
import Character4 from '../assets/Character4.jpeg'
import {useState} from 'react'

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
    const [testimonials]=useState(initialTestimonials);
    return(
        <section className='testimonials-section'>
            <div className='container'>
                <h2>Testimonials</h2>
                <div className='grid-4'>
                    {testimonials.map((testimonial)=>(
                        <article key={testimonial.id} className='testimonial-card'>
                            <div className='testimonial-rating'>{testimonial.rating}</div>
                            <div className='testimonial-profile'>
                                <img src={testimonial.image} alt={testimonial.name} />
                                <h3>{testimonial.name}</h3>
                            </div>
                            <p>{testimonial.review}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
export default CustomerSay;