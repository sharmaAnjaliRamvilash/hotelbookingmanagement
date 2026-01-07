import React from 'react'
import { Route,Routes, useLocation } from 'react-router-dom'
import Home from './Pages/Home'
import Navbar from './Component/Navbar';
import Hero from './Component/Hero';
import Footer from './Component/Footer';
import AllRooms from './Pages/AllRooms';
// import  {SignIn,SignInButton,SignedOut} from '@clerk/clerk-react'
function App() {
  const isOwnerPath = useLocation().pathname.includes("owner");
  return (
    <div>
      {!isOwnerPath  &&  <Navbar/>}
    

    <div className='min-h-70vh'>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/hotel' element={<AllRooms/>}/>
     </Routes>
      

    </div>
      
        <Footer/>

  
    
   
      
      
    </div>
  )
}

export default App
