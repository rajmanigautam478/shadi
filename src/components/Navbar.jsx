import React from 'react'
import logo from '../assets/White_png.png'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaShoppingBag } from "react-icons/fa";





const Navbar = () => {
  return (
    <div>
<header className=' flex justify-between  h-26 bg-red-600 '>

<div className='w-10% mx-10'>

<img src={logo} alt=""  className='h-20' />
</div>


{/* right */}

<div className="w-full h-24 bg-gray-200">

  {/* -------- TOP BAR (h-12) -------- */}
  <div className="flex justify-around items-center h-13 bg-red-500 text-white">

    <p>Get A Free Quote</p>

    <select className="text-black rounded px-3 py-1 text-sm">
      <option value="">Select City</option>
      <option value="Delhi">Delhi</option>
      <option value="Mumbai">Mumbai</option>
      <option value="Bangalore">Bangalore</option>
    </select>

    <p>Hire Free Wedding Planner</p>

    <div className="flex items-center gap-3 text-xl m">
      <FaFacebook />
      <FaTwitter />
      <FaYoutube />
      <FaInstagram />
    </div>
  </div>

  {/* -------- NAVBAR (h-12) -------- */}
  <div className="flex items-center  justify-between h-12 ">
    <nav className="flex items-center gap-8 font-semibold text-black mx-10">
      <a href="#" className="hover:text-red-600">Venues</a>
      <a href="#" className="hover:text-red-600">Vendors</a>
      <a href="#" className="hover:text-red-600">Real Wedding</a>
      <a href="#" className="hover:text-red-600">Wedz Assistance</a>
      <a href="#" className="hover:text-red-600">E-Invite</a>
      <a href="#" className="hover:text-red-600">Blog</a>




    </nav>

    <div className=' flex justify-center gap-3.5 px-9 text-center'>
<button className='flex justify-around items-center' ><FaShoppingBag />   Are you Vendor?</button>
      <button className=' border px-3 py-1 bg-red-600  rounded-md' >login</button>
    </div>
  </div>

</div>


</header>


    </div>
  )
}



export default Navbar