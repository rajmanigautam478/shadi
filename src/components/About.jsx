import React from 'react'
import photo from '../assets/saprator.png'
import { items } from '../constants/Icons'

const About = () => {





  return (
    <>



    <section className='text-center py-15 px-5  h-[50vh]'>
            <h1 className='font-bold text-2xl '>Wedding Planning Has Never Been So Easier
</h1>
<img src={photo} className='mx-auto' alt="photo" />
 
 <p>Sign up for Shaadi Baraati to get access to your all-in-one Wedding Planner</p>


 <div className="mt-12 flex flex-wrap justify-center gap-12">

{items.map((item,i)=>{
return <div key={i} className='grid '>


    <span>{item.icon && <item.icon/>}</span>
   <p>{item.label}</p>
</div>
}) 



}

 </div>

    

    <button className='bg-red-500 px-4 py-4 mt-5 text-center'>Start Planining</button>
    
    </section>



    


    

   
    
    </>
  )
}

export default About