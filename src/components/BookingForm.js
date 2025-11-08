import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "../styles/BookingForm.css";

const BookingForm = () => {
  const initialValues = {
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "",
    occasion: "",
    specialRequests: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string()
      .required("Name is required")
      .min(2, "Name must be at least 2 characters"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    date: Yup.date()
      .required("Date is required")
      .min(new Date(), "Date cannot be in the past"),
    time: Yup.string().required("Time is required"),
    guests: Yup.number()
      .required("Number of guests is required")
      .min(1, "Must have at least 1 guest")
      .max(10, "Maximum 10 guests allowed"),
    occasion: Yup.string().required("Occasion is required"),
    specialRequests: Yup.string().max(
      500,
      "Special requests must be less than 500 characters"
    ),
  });

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    // Here you would typically make an API call to save the reservation
    console.log("Form values:", values);
    setTimeout(() => {
      alert("Reservation submitted successfully!");
      resetForm();
      setSubmitting(false);
    }, 1000);
  };

  return (
    <div className="booking-form" role="main">
      <h2>Make a Reservation</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="form-group">
              <label htmlFor="name">Name:</label>
              <Field type="text" id="name" name="name" aria-label="Your name" />
              <ErrorMessage name="name" component="div" className="error" />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <Field
                type="email"
                id="email"
                name="email"
                aria-label="Your email address"
              />
              <ErrorMessage name="email" component="div" className="error" />
            </div>

            <div className="form-group">
              <label htmlFor="date">Date:</label>
              <Field
                type="date"
                id="date"
                name="date"
                aria-label="Reservation date"
              />
              <ErrorMessage name="date" component="div" className="error" />
            </div>

            <div className="form-group">
              <label htmlFor="time">Time:</label>
              <Field
                as="select"
                id="time"
                name="time"
                aria-label="Reservation time"
              >
                <option value="">Select a time</option>
                <option value="17:00">5:00 PM</option>
                <option value="18:00">6:00 PM</option>
                <option value="19:00">7:00 PM</option>
                <option value="20:00">8:00 PM</option>
                <option value="21:00">9:00 PM</option>
              </Field>
              <ErrorMessage name="time" component="div" className="error" />
            </div>

            <div className="form-group">
              <label htmlFor="guests">Number of Guests:</label>
              <Field
                type="number"
                id="guests"
                name="guests"
                min="1"
                max="10"
                aria-label="Number of guests"
              />
              <ErrorMessage name="guests" component="div" className="error" />
            </div>

            <div className="form-group">
              <label htmlFor="occasion">Occasion:</label>
              <Field
                as="select"
                id="occasion"
                name="occasion"
                aria-label="Occasion"
              >
                <option value="">Select an occasion</option>
                <option value="birthday">Birthday</option>
                <option value="anniversary">Anniversary</option>
                <option value="business">Business Dinner</option>
                <option value="other">Other</option>
              </Field>
              <ErrorMessage name="occasion" component="div" className="error" />
            </div>

            <div className="form-group">
              <label htmlFor="specialRequests">Special Requests:</label>
              <Field
                as="textarea"
                id="specialRequests"
                name="specialRequests"
                aria-label="Special requests"
              />
              <ErrorMessage
                name="specialRequests"
                component="div"
                className="error"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              aria-label="Submit reservation"
            >
              {isSubmitting ? "Submitting..." : "Make Reservation"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default BookingForm;
