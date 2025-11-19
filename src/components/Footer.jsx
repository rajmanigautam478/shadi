import React from "react";
import { IoMdBook } from "react-icons/io";
import { GiRoyalLove } from "react-icons/gi";
import { GiLovers } from "react-icons/gi";
import { FaShoppingCart } from "react-icons/fa";








const Footer = () => {
  return (
    <>
    
    <div className="w-full bg-red-500 flex flex-col items-center space-y-2 p-6">
  {/* Top 4 items in a row */}
  <div className="flex flex-wrap justify-center w-full max-w-6xl gap-2">
    <div className="flex items-center space-x-4 bg-red-500 p-4 rounded">
      <IoMdBook className="text-base text-white" />
      <div>
        <h1 className="font-semibold text-white mt-3">Weds magazine</h1>
        <p className="text-white">India wedding magazine for Bride and Groom</p>
      </div>
    </div>

    <div className="flex items-center space-x-4 bg-red-500 p-4 rounded">
      <GiRoyalLove className="text-base text-white" />
      <div>
        <h1 className="font-semibold text-white mt-3">Weds Invitation</h1>
        <p className="text-white">India's most loved online Wedding Invitations</p>
      </div>
    </div>

    <div className="flex items-center space-x-4 bg-red-500 p-4 rounded">
      <GiLovers className="text-3xl text-white" />
      <div>
        <h1 className="font-semibold text-white mt-3">Weds Assistance</h1>
        <p className="text-white">India's most loved online Wedding Invitations</p>
      </div>
    </div>

    <div className="flex items-center space-x-4 bg-red-500 p-4 rounded">
      <FaShoppingCart className="text-3xl text-white" />
      <div>
        <h1 className="font-semibold text-white mt-3">Weds Bazara</h1>
        <p className="text-white">India's most loved wedding store</p>
      </div>
    </div>
  </div>

  {/* Footer text full width */}
  <div className="w-full text-center text-sm text-white p-4">
    <p>
      © Shaadibaraati.com 2025. All rights reserved by Baraati Media & Entertainment Pvt Ltd. Terms & Conditions | Privacy Policy
    </p>
  </div>
</div>

    
    
    </>
  );
};

export default Footer;
