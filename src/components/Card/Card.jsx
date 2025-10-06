import React from 'react'

const Card = ({title,image}) => {
  return (
    <div style={{padding: '10px'}} className='card shrink-0 group  w-[90%] max-w-[400px] h-[170px] bg-[rgb(20,26,31)] relative overflow-hidden flex items-center justify-center text-center shadow-[2px_2px_10px_black,2px_2px_20px_black] rounded-[20px] hover:shadow-[2px_2px_10px_rgb(87,195,219),2px_2px_20px_rgb(82,207,205)] transition-all duration-200 cursor-pointer '>
      <h1 className='text-[30px] font-[600] bg-gradient-to-r from-[rgb(98,193,217)] to-white bg-clip-text text-transparent'>{title}</h1>
      <div className="hovercard backdrop-blur-[7px] flex items-center justify-center bg-gradient-to-t from-[rgba(121,205,220,0.486)] to-[rgba(12,17,20,0.495)] group-hover:translate-y-[0%] w-[100%] h-[100%] absolute bottom-0 translate-y-[100%] transition-all duration-500 ">
        <img className='h-[80%] drop-shadow-[2px_2px_10px_black]' src={image} alt="" />
      </div>
    </div>
  )
}

export default Card
