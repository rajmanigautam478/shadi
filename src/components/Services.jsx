import React from "react";
import images from "../assets/saprator.png";

const services = [
  {
    title: "Wedz Assistance",
    text: "Free Wedz Assistance, A Doorstep Service by Shaadibaraati, Plan your wedding with unlimited qualified wedding vendors as every minute detail is considered carefully with your needs, taste & budget.",
    icon: "https://www.shaadibaraati.com/assets/img/wedassistance/in-magz.png",
  },
  {
    title: "Wedz Magazine",
    text: "Indian Wedding Magazine for Brides & Grooms. We feature a community of India's leading luxury wedding experts and connect them to the world’s most discerning Indian Bride & Groom.",
    icon: "https://www.shaadibaraati.com/assets/img/wedassistance/in-asist.png",
  },
  {
    title: "Wedz Makeup",
    text: "Specialized Bridal Makeup, Hair Makeup, Beauty Services at Doorstep. Experts in personalized makeup that matches your personality and elegant style.",
    icon: "https://www.shaadibaraati.com/assets/img/wedassistance/in-invite.png",
  },
  {
    title: "Wedz Invitation",
    text: "Create Your Free Wedding Invitation Website. Share event schedules, RSVP, and all details with your guests through your personalized wedding website.",
    icon: "https://www.shaadibaraati.com/assets/img/wedassistance/in-makeup.png",
  },
  {
    title: "Wedz Venue",
    text: "Get a specialized Venue Manager, personalized venue suggestions, best prices, and negotiated deals for your shortlisted wedding venues.",
    icon: "https://www.shaadibaraati.com/assets/img/wedassistance/in-photo.png",
  },
  {
    title: "Wedz Photography",
    text: "Make your wedding a wonderful story with Wedz Photography. Experts in Wedding, Pre-wedding, Post Wedding, and Lifestyle Photography.",
    icon: "https://www.shaadibaraati.com/assets/img/wedassistance/in-venue.png",
  },
];

const Services = () => {
  return (
    <div className="max-w-6xl mx-auto py-16">

      {/* Top Separator */}
      <img src={images} alt="" className="mx-auto mb-10" />

      {/* Heading */}
      <h1 className="text-center text-2xl font-semibold mb-6 text-red-600">
        Shaadi Baraati Inhouse Services
      </h1>

      <img src={images} alt="" className="mx-auto mb-12" />

      {/* 2 Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 px-4">

        {services.map((item, i) => (
          <div
            key={i}
            className={`flex items-start gap-5 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Icon */}
            <img src={item.icon} className="w-20 h-20 object-contain" />

            {/* Text */}
            <div className="w-[80%]">
              <h2 className="text-red-600 font-semibold text-lg">
                {item.title}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">
                {item.text}
              </p>
              <p className="text-red-500 text-sm mt-3 cursor-pointer">
                Read More →
              </p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Services;
