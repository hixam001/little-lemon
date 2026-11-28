import React from 'react'
import MA1 from '../assets/Mario and Adrian A.jpg'
import MA2 from '../assets/Mario and Adrian b.jpg'
function Chicago(){
    return(
        <section className='about-section'>
            <div className='container grid-2'>
                <div className='about-content'>
                    <h2>Little Lemon</h2>
                    <h3>Chicago</h3>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, with 
                        additional placeholder variations available in the source text. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
                        tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                </div>
                <figure className='about-image'>
                    <img src={MA1} alt='Mario and Adrian' className='about-image-top' />
                    <img src={MA2} alt='Mario and Adrian' className='about-image-bottom' />
                </figure>
            </div>
        </section>
    )
}
export default Chicago;