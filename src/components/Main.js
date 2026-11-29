import React from 'react'
import {Routes,Route} from 'react-router-dom'
import HomePage from './HomePage.js'
import BookingPage from './BookingPage.js'
import Chicago from './Chicago.js'
import Specials from './Specials.js'
import {useReducer} from 'react'
import ConfirmedBooking from './ConfirmedBooking.js'
import { useNavigate } from 'react-router-dom'

export function initializeTimes(){
    const today= new Date();
    return window.fetchAPI
    ? window.fetchAPI(today)
    : ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"]
}
export function updateTimes(state,action){
    switch(action.type){
        case "UPDATE_TIME":{
            const selectedDate = new Date(action.payload);
            return window.fetchAPI ? window.fetchAPI(selectedDate) : state;
        }
        default:
            return state;
    }
}

function Main(){
    const [availableTimes,dispatch]=useReducer(updateTimes,initializeTimes())
    const navigate = useNavigate();
    function submitForm(formData){
        if (window.submitAPI && window.submitAPI(formData)){
            navigate("/confirmed")
        }
    }

    return(
        <main>
            <Routes>
                <Route path='/' element={<HomePage />}></Route>
                <Route path='/about' element={<Chicago />}></Route>
                <Route path='/menu' element={<Specials />}></Route>
                <Route path='/booking' element={<BookingPage availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />} ></Route>
                <Route path='/confirmed' element={<ConfirmedBooking />}></Route>
            </Routes>
        </main>
    )
}
export default Main;