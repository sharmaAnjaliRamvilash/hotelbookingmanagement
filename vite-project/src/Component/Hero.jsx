import React from 'react'
import { assets, cities } from '../assets/assets'

function Hero() {
  return (
    <div className='flex flex-col items-start  justify-center   px-6 md:px-12 lg:px-16 xl:px-32 bg-[url("src/assets/heroImage.png")] bg-no-repeat bg-center bg-cover  h-screen ' >
      <p className='bg-blue-200 px-5 rounded-2xl py-1'>The Ultimate hotel Experience</p>
      <h1 className='py-6 text-2xl md:text-5xl  md:text-[56px] md:leading-[50px]  font-bold md:font-extrabold max-w-xl mt-4  text-amber-50'>Discover your perfect gateway destination</h1>
      <p className='md:leading-[30px] text-amber-50 text-sm  md:text-base mt-2  max-w-130'> unparalled luxury and comfort await at the world's most exclusive hotels and resrts .Start your journey todat</p>


      <form className='mt-4 bg-white text-gray-500 rounded-lg px-6 py-4  flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto'>

            <div>
                <div className='flex items-center gap-2'>
                    <img src={assets.calenderIcon} alt="calendra icon" />
                    <label htmlFor="destinationInput">Destination</label>
                </div>
                <input list='destinations' id="destinationInput" type="text" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" placeholder="Type here" required />
                <datalist id='destinations'>
                  {cities.map((city,i)=>(
                    <option key={i} value={city}/>


                  ))}

                </datalist>
            </div>

            <div>
                <div className='flex items-center gap-2'>
                    <img src={assets.calenderIcon} alt="calendra icon" />
                    <label htmlFor="checkIn">Check in</label>
                </div>
                <input id="checkIn" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
            </div>

            <div>
                <div className='flex items-center gap-2'>
                     <img src={assets.calenderIcon} alt="calendra icon" />
                    <label htmlFor="checkOut">Check out</label>
                </div>
                <input id="checkOut" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
            </div>

            <div className='flex md:flex-col max-md:gap-2 max-md:items-center'>
                <label htmlFor="guests">Guests</label>
                <input min={1} max={4} id="guests" type="number" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16" placeholder="0" />
            </div>

            <button className='flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1' >
               <img src={assets.searchIcon} alt="calendra icon" className='h-6' />
                <span>Search</span>
            </button>
        </form>



     
      
    </div>
  )
}

export default Hero
