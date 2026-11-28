import React from 'react'
import {Routes,Route} from 'react-router-dom'
import HomePage from './HomePage.js'
import BookingPage from './BookingPage.js'
import Chicago from './Chicago.js'
import Specials from './Specials.js'

function Main(){
    return(
        <main>
            <Routes>
                <Route path='/' element={<HomePage />}></Route>
                <Route path='/about' element={<Chicago />}></Route>
                <Route path='/menu' element={<Specials />}></Route>
                <Route path='/booking' element={<BookingPage />}></Route>
            </Routes>
        </main>
    )
}
export default Main;