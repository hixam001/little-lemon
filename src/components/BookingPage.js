import BookingForm from './BookingForm';
function BookingPage({ availableTimes,dispatch }){
    return(
        <section className='container'>
            <BookingForm availableTimes={availableTimes} dispatch={dispatch} />
        </section>
    )
}
export default BookingPage;