import React from 'react'
import images from '../assets/saprator.png'
import { RiSpam2Fill } from 'react-icons/ri';

const Vendor = () => {



const categories = [
    {
      name: "Wedding Venues",
      img: "https://www.shaadibaraati.com/category-image/0c141897467e5e3d021cc13415c64001.jpg",
    },
    {
      name: "Wedding Caterers",
      img: "https://www.shaadibaraati.com/category-image/3de454d9d0097faf4304f82c624cf18b.png",
    },
    {
      name: "Bridal Makeup Artist",
      img: "https://www.shaadibaraati.com/category-image/c67d2869aa133a4c917f081557cd4455.jpg",
    },
    {
      name: "Wedding Photographer",
      img: "https://www.shaadibaraati.com/category-image/52b315ce3d042fa8f007512f605993f4.jpg",
    },
    {
      name: "Planning & Decoration",
      img: "https://www.shaadibaraati.com/category-image/ca60d54f9db7ae04a9421346a3e8030f.jpg",
    },
    {
      name: "Bridal Mehendi",
      img: "https://www.shaadibaraati.com/category-image/5f01a5d0356bfa8aff2e6daf87ae2a58.jpg",
    },
  ];









  return (
   <div className="h-[100vh] text-center py-15 px-5">

  <h1>Vendors Categories</h1>

  <img src={images} alt="" className="mx-auto"  />

  <p>
    Find trusted wedding services in all Indian cities & Book Verified Vendors in simple steps.
  </p>

  {/* Grid for categories */}
  <div className="grid grid-cols-3 gap-2 mt-5">
    {categories.map((item, i) => (
      <div key={i} className="flex flex-col items-center mt-3">
        <img src={item.img} alt={item.name} className="w-65  h-50 transition-transform duration-500 ease-in-out hover:scale-110" />
        <span className="mt-2 font-medium">{item.name}</span>
      </div>
    ))}
  </div>

  <button className="mt-5 px-4 py-2 bg-black text-white rounded-lg">
    View All Categories
  </button>

</div>

    
  )
}

export default Vendor