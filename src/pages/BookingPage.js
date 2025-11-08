import React from "react";
import BookingForm from "../components/BookingForm";
import "../styles/BookingPage.css";

const BookingPage = () => {
  return (
    <main className="booking-page" role="main">
      <section className="booking-hero" aria-label="Reservations">
        <h1>Make a Reservation</h1>
        <p>Join us for an unforgettable Mediterranean dining experience.</p>
      </section>

      <section className="booking-section" aria-label="Booking form">
        <div className="booking-container">
          <div className="booking-info">
            <h2>Reservation Information</h2>
            <p>
              Please fill out the form below to make your reservation. For
              parties larger than 10, please call us directly.
            </p>
            <div className="contact-info">
              <h3>Contact Us</h3>
              <p>Phone: (312) 000-0000</p>
              <p>Email: reservations@littlelemon.com</p>
              <p>Hours of Operation:</p>
              <ul>
                <li>Monday - Friday: 11:00 AM - 10:00 PM</li>
                <li>Saturday - Sunday: 10:00 AM - 11:00 PM</li>
              </ul>
            </div>
          </div>
          <BookingForm />
        </div>
      </section>
    </main>
  );
};

export default BookingPage;
