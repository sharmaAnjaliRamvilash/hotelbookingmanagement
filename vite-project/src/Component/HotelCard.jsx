import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

   

function HotelCard({room,index}) {
  return (
        <>
           <Link to={'/rooms/'+room._id} onClick={()=>scroll(0,0)} key={room._id} className='relative max-w-70 w-full  rounded-xl overflow-hidden bg-white text-grey-500/90 shadow-[0px_4px_4px_rgba(0,0,0,0.5)]'>
          <img src={room.images[0]} alt="rooms_images"  />
         { index%2===0 &&  <p className='bg-white rounded-full text-grey-900 absolute top-3 left-3 text-xs px-3 py-1 font-medium'>Best seller</p>}
          <div className='p-4 pt-5'>
            <div className='flex items-center  justify-between'>
              <p className='font-playfair text-xl font-medium text-grey-800'>
                {room.hotel.name}
              </p>
                <div className='flex items-center gap-1'>
                  <img src={assets.starIconFilled} alt="star_icon" />  4.5
                </div>
            </div>
            {/*   rooms addresss   */}
            <div className='flex items-center gap-1 text-sm'>
              <img src={assets.locationIcon} alt="locations_icon" />
              <span  className='text-black'>{room.hotel.address}</span>

            </div>
            {/* .........................  rooms price */}
            <div className='flex items-center justify-between mt-4'>
              <p><span className='text-xs text-grey-800'>${room.pricePerNight}</span>/night</p>
              <button className='px-4 py-2 text-sm font-medium transition-all cursor-pointer hover:bg-grey-50 rounded border border-grey-300'>Book Now</button>
            </div>
          </div>
         </Link>
        </>
  )
}

export default HotelCard
