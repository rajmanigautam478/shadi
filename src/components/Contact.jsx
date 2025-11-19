import React from "react";
import img from "../assets/saprator.png";

const Contact = () => {
  return (
    <>
      <div className="text-center">
        <img
          src="https://www.shaadibaraati.com/assets/img/cust-care.png"
          alt="image"
          className="w-15 mx-auto mt-4"
        />
        <img src={img} alt="" className="mx-auto" />
        <h1 className="text-red-600 text-xl font-bold">
          Talk to a Wedding Expert for Free
        </h1>
        <p className="mt-3 font-semibold">
          We're here to help! All 7 days - 10:00 am to 6:30 pm.
        </p>
        <p className="text-red-500 font-bold mt-3">Call +919971120292</p>

        {/* 2 portoin */}

        <div>
          <div>
            
            <h1>Shaadi Baraati - Indian Online Wedding Portal</h1>
            <p>
              Shaadi Baraati - The quickest way to find your dream wedding
              venues, Wedding Photographers, Bridal Makeup, Mehendi Artist,
              Caterers, Decorators, Floral Jewelry, Astrology, Band, Fireworks &
              Varmala, DJ Sound, Honeymoon Package, Bridal Wear, Invitation,
              etc. & more in 3 simple steps – Search, Select and Book. In a vast
              online wedding market, we are specialized in providing customized
              wedding needs considering your taste, budget and preferences.
              Shaadi Baraati is stress free, hassle free, and just plan free
              with Wedz Assistance Service.F
            </p>
          </div>
          <div></div>
        </div>
      </div>
    </>
  );
};

export default Contact;
