import React from 'react'
import { assets, testimonials } from '../assets/assets'

function StartRating({rating=4}) {
  return (
    <>

  {Array(5).fill('').map((_,index)=>(
      <img src={rating>index*1 ?  assets.starIconFilled : assets.starIconOutlined} alt={"star icon"} className='w-4.5 h-4.5' />

  ))}
      
    </>
  )
}

export default StartRating
