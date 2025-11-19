import React from "react";
import img from "../assets/saprator.png";

const data = [
  {
    image: "https://www.shaadibaraati.com/assets/img/icon/c.png",
    name: "SEARCH",
    text: "Get Quotations, Compare, And Book The Best Vendor For Your Wedding.",
  },
  {
    image: "https://www.shaadibaraati.com/assets/img/icon/b.png",
    name: "SELECT",
    text: "Select The Preferred Vendors And Send Your Requirements To Them.",
  },
  {
    image: "https://www.shaadibaraati.com/assets/img/icon/a.png",
    name: "BOOK",
    text: "Get Quotations, Compare, And Book The Best Vendor For Your Wedding.",
  },
];

const Work = () => {
  return (
    <div>
      <section className="h-[50vh]  text-center py-15 px-5">
        <h1 className="text-red-600 text-2xl font-bold">How It Works</h1>

        <img src={img} alt="photo"  className="mx-auto" />
        <p>
          Book the Best Verified Vendors according to you requirement in 3
          Simple Steps.
        </p>

        <div className="grid grid-cols-3 gap-2 mt-5">
          {data.map((item, i) => (
            <div key={i} className="flex flex-col items-center mt-3">
              <img src={item.image} alt={item.name} />
              <span className="text-red-700 ">{item.name}</span>
              <span className="font-semibold "> {item.text}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Work;
