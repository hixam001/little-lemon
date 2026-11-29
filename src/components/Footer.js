import React from 'react'
import {Link} from 'react-router-dom'
import Logo from '../Logo.svg'
function Footer(){
    return(
        <footer>
            <section className="footer-section">
                <div className="container grid-4">
                    <div className='footer-logo-card'>
                        <img src={Logo} alt='Logo' />
                    </div>
                    <div className='footer-col' aria-label='Footer Navigation'>
                        <h3>Doormat Navigation</h3>
                        <ul>
                            <li><Link to='/'>Home</Link></li>
                            <li><Link to='/about'>About</Link></li>
                            <li><Link to='/menu'>Menu</Link></li>
                            <li><Link to='/reservations'>Reservations</Link></li>
                            <li><Link to='/order-online'>Order Online</Link></li>
                            <li><Link to='/login'>Login</Link></li>
                        </ul>
                    </div>
                    <div className='footer-col' aria-label='Footer Contact'>
                        <address>
                            <h3>Contact</h3>
                            <ul>
                                <li>Address</li>
                                <li>Phone Number</li>
                                <li>Email</li>
                            </ul>
                        </address>
                    </div>
                    <div className='footer-col' aria-label='Social Media Links'>
                        <h3>Social Media Links</h3>
                        <ul>
                            <li>Address</li>
                            <li>Phone Number</li>
                            <li>Email</li>
                        </ul>
                    </div>
                </div>
            </section>
        </footer>
    )
}

export default Footer;