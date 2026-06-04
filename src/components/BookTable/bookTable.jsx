import React, { useState } from 'react';
import './bookTable.css';

const BookingForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');

  const services = ['Haircut', 'Coloring', 'Shaving', 'Hair Treatment'];
  const timeslots = ['10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM'];

  const handleSubmit = (e) => {
    e.preventDefault();

    // Log the data for now, you can send this to a backend API
    console.log('Booking Details:', { name, email, phone, service, date, time, message });
    alert('Your appointment has been booked successfully!');
    
    // Reset the form
    setName('');
    setEmail('');
    setPhone('');
    setService('');
    setDate('');
    setTime('');
    setMessage('');
  };

  return (
    <div className="app__booking-form">
      <h2 className="app__booking-form-heading">Book Your Appointment</h2>
      <form className="app__booking-form-container" onSubmit={handleSubmit}>
        <div className="app__booking-form-group">
          <label className="app__booking-form-label" htmlFor="name">Full Name</label>
          <input
            className="app__booking-form-input"
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Enter your full name"
          />
        </div>

        <div className="app__booking-form-group">
          <label className="app__booking-form-label" htmlFor="email">Email Address</label>
          <input
            className="app__booking-form-input"
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email address"
          />
        </div>

        <div className="app__booking-form-group">
          <label className="app__booking-form-label" htmlFor="phone">Phone Number</label>
          <input
            className="app__booking-form-input"
            type="tel"
            id="phone"
            name="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            placeholder="Enter your phone number"
          />
        </div>

        <div className="app__booking-form-group">
          <label className="app__booking-form-label" htmlFor="service">Select Service</label>
          <select
            className="app__booking-form-input"
            id="service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
          >
            <option value="">-- Select Service --</option>
            {services.map((serviceOption, index) => (
              <option key={index} value={serviceOption}>
                {serviceOption}
              </option>
            ))}
          </select>
        </div>

        <div className="app__booking-form-group">
          <label className="app__booking-form-label" htmlFor="date">Select Date</label>
          <input
            className="app__booking-form-input"
            type="date"
            id="date"
            name="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="app__booking-form-group">
          <label className="app__booking-form-label" htmlFor="time">Select Time</label>
          <select
            className="app__booking-form-input"
            id="time"
            name="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          >
            <option value="">-- Select Time --</option>
            {timeslots.map((timeslot, index) => (
              <option key={index} value={timeslot}>
                {timeslot}
              </option>
            ))}
          </select>
        </div>

        <div className="app__booking-form-group">
          <label className="app__booking-form-label" htmlFor="message">Special Requests</label>
          <textarea
            className="app__booking-form-input"
            id="message"
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Any special requests or notes"
          />
        </div>

        <button type="submit" className="app__booking-form-submit">
          Book Appointment
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
