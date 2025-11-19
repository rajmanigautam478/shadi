import React from 'react'
import photos from '../assets/saprator.png'
const Blogs = () => {


const blogdata= [
    {
      img: "https://www.shaadibaraati.com/blog-image/7a9699b26bebe8d92d1ce6e375bbcef3.jpg",
      des: "The BiggestWedding Trandesfor 2025",
     
      
    },
    {
      img: "https://www.shaadibaraati.com/blog-image/83f65c7e34f8690b269cc18f77e423c6.jpeg",
      des: " The ultimate Guide to Chosing The Perfect Wedding planer in lakhnau",
      
      
    },
    {
      img: "https://www.shaadibaraati.com/blog-image/edb6270c76d42ac681b7dc45894ac1ca.jpeg ",
      des: " Collage sweetheart to Parterns for life",
      
    },
];


  return (
    <>
    
    <section className='text-center mt-5'>
    
    <h1 className='text-red-600 text-2xl font-bold'>our Blogs</h1>
    
    <img src={photos} alt="" className='mx-auto' />
    <p className='text-sm text-black'>Read up on these wedding Blogs while you are looking forward to your own special day.</p>
    


<div className="w-full flex justify-center">
  <div className="grid grid-cols-3 gap-4 place-items-center py-6">

    {blogdata.map((item, i) => (
      <div 
        key={i} 
        className="bg-white shadow-lg rounded-xl p-4 w-80 h-64 
                   text-center flex flex-col items-center 
                   hover:scale-105 duration-300"
      >
        {/* IMAGE */}
        <img 
          src={item.img} 
          alt="name" 
          className="w-full h-40 object-cover rounded-md mb-3"
        />

        {/* DESCRIPTION */}
        <span className="text-sm font-semibold text-gray-700">
          {item.des}
        </span>
      </div>
    ))}

  </div>
</div>






<div>
    <button className=' border-2 border-dashed border-gray-500 
    px-4 py-2 rounded-md 
    text-gray-700 font-semibold 
    hover:bg-red-600 hover:text-white hover:border-red-600
    duration-300 '>VIew all</button>
</div>


       </section>
    
    </>
  )
}

export default Blogs