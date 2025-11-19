import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Vendor from './components/Vendor'
import Work from './components/Work'
import Plan from './components/Plan'
import Service from './components/Services'
import Invite from './components/Invite'
import Realwedding from './components/Realwedding'
import Blogs from './components/Blogs'
import Contact from './components/Contact'
import  Description  from './components/Description'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
<Navbar/>
<Hero></Hero>
<About></About>
<Vendor></Vendor>
<Work></Work>
<Plan></Plan>
<Service></Service>
<Invite></Invite>
<Realwedding></Realwedding>
 <Blogs></Blogs> 
 <Contact></Contact>
 <Description></Description>
 <Footer></Footer>
    </div>
  )
}

export default App