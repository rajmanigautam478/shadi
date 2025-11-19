import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";   // ⭐ Correct import

import "swiper/css";
import "swiper/css/autoplay";

const Hero = () => {
  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      autoplay={{
        delay: 2000,
        disableOnInteraction: false
      }}
      loop={true}
    >
      
<SwiperSlide>
  <div
    className=" relative h-[70vh] w-full bg-cover bg-center bg-no-repeat bg-[url('https://www.shaadibaraati.com/main_banner/e6fb902b5b487cb328b4f2ada15a3e17.png')]">


<div className="absolute inset-0 flex flex-col items-center justify-center 
    text-white text-center px-4 space-y-4">

<h1 className=" text-6xl text-center font-bold">Plan Your Dream Weddings</h1>

<p className=" font-semibold text-2xl">Search over 50,000+ local professionals with reviews, pricing, availability, and more

</p>
<div className="flex ">
   <input 
  type="text" 
  className="border px-4 py-2 rounded-lg"
/>

    <button className="border px-2 py-2 bg-red-500 rounded-sm"> Get Started</button>
   
</div>


 <ul>
         <a href="#" className="hover:text-red-600">wedding Planers</a>
      <a href="#" className="hover:text-red-600">wedding-cataring</a>
      <a href="#" className="hover:text-red-600">Bridal makeup Artist</a>
      <a href="#" className="hover:text-red-600">Wedding photographer</a>
      <a href="#" className="hover:text-red-600">Weddingdecoretor</a>
      <a href="#" className="hover:text-red-600">Bridal Mehadi</a>
        
    </ul>


</div>



  </div>
</SwiperSlide>

<SwiperSlide>
  <div
    className=" relative h-[70vh] w-full bg-cover bg-center bg-no-repeat bg-[url('https://www.shaadibaraati.com/main_banner/22442163244fef80ac6edb242b0a9a63.png')]">
  </div>
</SwiperSlide>






    </Swiper>
  );
};

export default Hero;
