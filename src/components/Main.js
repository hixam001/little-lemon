import React from 'react'
import {Routes,Route} from 'react-router-dom'
import HomePage from './HomePage.js'
import BookingPage from './BookingPage.js'
import Chicago from './Chicago.js'
import Specials from './Specials.js'
import {useReducer} from 'react'

export function initializeTimes(){
    return ["17:00","18:00","19:00","20:00","21:00","22:00"]
}
export function updateTimes(state,action){
    switch(action.type){
        case "UPDATE_TIME":
            return initializeTimes();
        default:
            return state;
    }
}

function Main(){
    const [availableTimes,dispatch]=useReducer(updateTimes,[],initializeTimes())

    return(
        <main>
            <Routes>
                <Route path='/' element={<HomePage />}></Route>
                <Route path='/about' element={<Chicago />}></Route>
                <Route path='/menu' element={<Specials />}></Route>
                <Route path='/booking' element={<BookingPage />} availableTimes={availableTimes} dispatch={dispatch}></Route>
            </Routes>
        </main>
    )
}
export default Main;