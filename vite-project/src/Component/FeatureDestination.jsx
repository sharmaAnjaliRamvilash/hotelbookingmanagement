import React from 'react'
import { roomsDummyData } from '../assets/assets'
import HotelCard from './HotelCard'
import Title from './Title'
import { useNavigate } from 'react-router-dom'

function FeatureDestination() {
  const navigate =   useNavigate();
  return (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 xl:px-2 bg-slate-50 py-50'>
      <Title title={"Featured Destination"} subtitle={"choose your perfect destination to get free and comfort zone choose the best property in our hotel and get best services  we  will provide the best services  to you  and to all  family  thanks to  stay here"}/>
        <div className='flex flex-wrap items-center justify-center gap-6 mt-20 mb-6'>
           {roomsDummyData.slice(0,4).map((room,index)=>(
                <HotelCard key={room._id}  room={room} index={index}/>
           ))}
        </div>

        <div className='mt-11'>
          <button onClick={()=>{navigate('/rooms/'); scroll(0,0)}} className='rounded-full border border-blue-950  text-[20px] hover:bg-grey-50  transition-all duration-150 px-4 py-1.5 cursor-pointer flex items-center justify-center' >Book Now</button>
        </div> 
        
      
    </div>
  )
}

export default FeatureDestination
