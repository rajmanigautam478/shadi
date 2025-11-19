import React from 'react'
import photo from '../assets/saprator.png'
const Realwedding = () => {


const wedding = [
    {
      img: "https://www.shaadibaraati.com/weding/be48daab88b124c6098761b8fe89c5fa.JPG",
      name: "Ridhima & safal",
      place:"jaipur",
      
    },
    {
      img: "https://www.shaadibaraati.com/weding/7374389d952fe0dd2537c09ffe9fb7dd.jpg",
      name: "Shefali & Nitesh",
      place:"goa",
      
    },
    {
      img: "https://www.shaadibaraati.com/weding/1735704fd2b19bd955022753ce88101c.jpg ",
      name: " Bhavesh & Divya",
      place:"Ahmadabad",
    },
    {
      img:"https://www.shaadibaraati.com/weding/6e848a3319dcdbd5aa31a74fc2acb68e.jpg",
       name:"Umang & soumail",
       place: "", 
    },
  ];







  return (
   <>
   <section className='text-center mt-5'>

<h1 className='text-red-600 text-2xl font-bold'>Real Wedding Stories</h1>

<img src={photo} alt="" className='mx-auto' />
<p className='text-sm text-black'>Real Life Happy Couple’s share their touching and Sweet wedding stories.</p>



<div className="w-full  flex justify-center items-center  mt-6">

  <div className="grid grid-cols-4 gap-6">
    {wedding.map((item, i) => (
      <div
        key={i}
        className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center 
                   transform transition duration-300 hover:scale-105"
      >
        <img
          src={item.img}
          alt=""
          className="w-40 h-40 object-cover rounded-lg"
        />

        <p className="text-lg font-semibold mt-3">{item.name}</p>
        <p className="text-gray-600">{item.place}</p>
      </div>
    ))}
  </div>

</div>






   </section>
   
   </>
  )
}

export default Realwedding