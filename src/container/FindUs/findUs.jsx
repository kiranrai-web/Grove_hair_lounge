import React from "react";
import "./findUs.css";
import { SubHeading } from '../../components';

const findUs = () => {
  return (
    <div>
      <div className="app__bg app__wrapper section__padding " id="contact">
        <div className="app__wrapper_info">
          <SubHeading title="Contact" />
          <h1 className="headtext__cormorant" style={{ marginBottom: "3rem" }}>
            Find Us
          </h1>
          <div className="app__wrapper-content">
            <p className="p__opensans">
              Lane Ends Bungalow, Whatcroft Hall Lane, Rudheath, CW9 7SG
            </p>
            <p
              className="p__cormorant"
              style={{ color: "#DDCA87", margin: "2rem 0" }}
            >
              Opening Hours
            </p>
            <p className="p__opensans">Mon - Fri: 10:00 am - 02:00 am</p>
            <p className="p__opensans">Sat - Sun: 10:00 am - 03:00 am</p>
          </div>
          <button className="custom__button" style={{ marginTop: "2rem" }}>
            Visit Us
          </button>
        </div>

        <div className="app__wrapper_img">
          <iframe
            title="Hair Salon Location"
            src="https://maps.google.com/maps?q=Lane+Ends+Bungalow,+Whatcroft+Hall+Lane,+Rudheath,+CW9+7SG&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: '400px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
};

export default findUs;
