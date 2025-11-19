import React, { useState } from "react";
import photo from "../assets/saprator.png";
import { MdPreview } from "react-icons/md";
import { MdEdit } from "react-icons/md";

const Invite = () => {
  const [active, setActive] = useState("Mehndi");

  const buttons = ["Mehndi", "Engagement", "Wedding", "Reception"];

  const detail = [
    {
      img: "https://www.shaadibaraati.com/assets/img/e-invite/mehindhi1.jpg",
      description: "mehadi template1",
      
    },
    {
      img: "https://www.shaadibaraati.com/assets/img/e-invite/mehindhi2.jpg",
      description: "mehadi tempalate2",
      
    },
  ];

  return (
    <>
      <div className="text-center mt-5">
        <h1 className="text-2xl font-bold text-red-500">E-Invite</h1>
        <img src={photo} alt="photo" className="mx-auto mt-4" />
        <p className="text-sm mt-4">
          Customize and send free Online Invitation for your Mehendi,
          Engagement, Wedding And Reception Events using our wide selection of
          templates.
        </p>

        <div className="flex justify-center items-center gap-4 mt-5">
          {buttons.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`
            px-4 py-2 rounded-lg transition 
            ${
              active === item
                ? "bg-red-600 text-white"
                : "bg-gray-200 text-black"
            }
          `}
            >
              {item}
            </button>
          ))}
        </div>

<div className="flex items-center justify-center gap-4 mx-auto my-7">
  {detail.map((item, i) => (
    <div
      key={i}
      className="flex flex-col items-center text-center gap-2  "
    >
      {/* IMAGE */}
      <img
        src={item.img}
        alt="hotp"
        className="w-70 h-auto"
      />

      {/* DESCRIPTION */}
      <p className="font-semibold text-sm">
        {item.description}
      </p>

      {/* ICONS */}
      <div className="flex items-center gap-2 ">
        <MdEdit className="border px-2 py-2 bg-red-500 rounded-2xl" />
        <MdPreview className="border px-2 py-2 bg-red-500 rounded-2xl" />
      </div>
    </div>
  ))}
</div>



        
      </div>
    </>
  );
};

export default Invite;
