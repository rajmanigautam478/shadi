import React from "react";
import { items } from "../constants/Icons";

const Plan = () => {
  return (
    <>
      <div className=" flex h-[50vh]">
        <div className="w-1/2  flex items-center justify-center text-black py-16 px-10 bg-red-500 ">

        <div className="grid grid-cols-3 gap-y-12 gap-x-6">
          {items.map((item, i) => {
         return   <div key={i} className="flex flex-col items-center text-center ">



              <span>{item.icon && <item.icon />}</span>
              <p>{item.label}</p>
            </div>;
          })}
          </div>
        </div>

        <div className="w-1/2  text-center">
          

          <h1 className="text-3xl  mt-30">Your One-Stop Shop for Wedding <br /> Planning - Wedz Assistance</h1> 
<p className="text-sm mt-4 ">Plan your dream wedding with the help of our wedding planning experts</p>

<button className="border px-2 py-2 bg-red-500 rounded-md mt-6 text-white">Start Planing</button>

        </div>
      </div>
    </>
  );
};

export default Plan;
