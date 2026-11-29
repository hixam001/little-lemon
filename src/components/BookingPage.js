import BookingForm from './BookingForm';
function BookingPage({ availableTimes,dispatch,submitForm }){
    return(
        <section className='container'>
            <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
        </section>
    )
}
export default BookingPage;