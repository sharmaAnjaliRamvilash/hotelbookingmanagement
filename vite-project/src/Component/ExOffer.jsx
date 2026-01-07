import React from 'react'
import Title from './Title'
import { assets, exclusiveOffers } from '../assets/assets'

function ExOffer() {
  return (
    <div  className='flex  flex-col items-center px-6 md:px-16 lg:px-24 xl:px-32 pt-10 pb-20'>
        <div className='w-full flex flex-col md:flex-row   items-center justify-between'>
            <Title title={"Exclusive offer"} subtitle={"Take  advanage of our limited offer for limited times ans special package to enhance your stay and create unforgettable memories"}/>
            <button className='group  flex items-center gap-2 text-green-950 font-medium cursor-pointer  max-md:mt-12'>View all  offers <img src={assets.arrowIcon} alt="arrow_icon" className=' group-hover:translate-x-1 transition-all  hover:scale-90' /></button>
        </div>

        <div className='grid md:grid-cols-1 lg:grid-cols-2  xl:grid-cols-3  gap-3  '>
          {exclusiveOffers.map((items)=>(
            <div key={items._id} className='group  flex flex-col rounded-xl  py-12 gap-3.5 text-white items-start justify-between  bg-center bg-no-repeat bg-cover   md:pt-18 px-4 relative mt-16  mb-8'  style={{backgroundImage:`url(${items.image})`}}>
              <p className='absolute top-5 bg-white rounded-full px-3 text-black  py-1.5'>{items.priceOff}% OFF</p>
              <div>
                <p className='text-2xl font-bold'>{items.title}</p>
                <p>{items.description}</p>
                <p className='text-xs'>{items.expiryDate}</p>
              </div>
              <button className='flex gap-2  bg-blue-300  rounded-2xl px-4 py-2 cursor-pointer'>View Offer <img src={assets.arrowIcon} alt="" className='hover:scale-105 transition-all'/></button>
              </div>

          ))}
          
        </div>
      
    </div>
  )
}

export default ExOffer
