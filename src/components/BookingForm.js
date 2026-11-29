import React from 'react'
import {useState} from 'react'

function BookingForm({availableTimes=[],dispatch,submitForm }){
    const [date,setDate]=useState("");
    const [time,setTime]=useState("17:00")
    const [guests,setGuests]=useState(1);
    const [occasion,setOccasion]=useState("Birthday")

    function handleSubmit(e){
        e.preventDefault();
        if(!isFormValid) return;
        if (submitForm) {
            submitForm({ date, time, guests, occasion });
        }
        console.log({ date, time, guests, occasion });
    }
    function handleDateChange(e){
        const selectedDate=e.target.value;
        setDate(selectedDate);
        dispatch({type:"UPDATE_TIME" ,payload:selectedDate})
    }
    const today = new Date().toISOString().split("T")[0];
    const isFormValid= Boolean(date) && date>=today && Boolean(time) && Number(guests)>=1 && Number(guests)<=10 &&Boolean(occasion);
    return(
        <form onSubmit={handleSubmit} style={{ display: 'grid', maxWidth: '200px', gap: '20px' }}>
            <label htmlFor="res-date">Choose date</label>
            <input type="date" id="res-date"  value={date} onChange={handleDateChange} required min={new Date().toISOString().split("T")[0]} aria-required="true" />
            <label htmlFor="res-time">Choose time</label>
            <select id="res-time" value={time} onChange={(e)=>setTime(e.target.value)} required aria-required="true">
                {availableTimes.map((slot)=>(
                    <option key={slot} value={slot} >{slot}</option>
                ))}
            </select>
            <label htmlFor="guests">Number of guests</label>
            <input type="number" placeholder="1" min="1" max="10" id="guests" value={guests} onChange={(e)=>setGuests(e.target.value)} required aria-required="true" />
            <label htmlFor="occasion">Occasion</label>
            <select id="occasion" value={occasion} onChange={(e)=>setOccasion(e.target.value)} required aria-required="true">
                <option>Birthday</option>
                <option>Anniversary</option>
            </select>
            <input type="submit" value="Make Your reservation" disabled={!isFormValid} aria-disabled={!isFormValid} aria-label="On Click" />
        </form>
    );
}

export default BookingForm