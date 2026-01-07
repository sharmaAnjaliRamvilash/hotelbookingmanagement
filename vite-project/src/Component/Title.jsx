import React from 'react'

function Title({title,subtitle,font,align}) {
  return (
    <div className={`${font || "font-playfair"} text-4xl md:text-[40px] max-w-2xl align-center justify-center flex flex-col items-center text-center   md:items-center md:text-left`}>
        <h1 className='text-4xl md:text-[40px]'>{title}</h1>
        <p className='text-sm  md:text-base text-grey-500/50 mt-2 max-w-174 max font-medium items-center text-center'>{subtitle}</p>
      
    </div>
  )
}

export default Title
