import React from 'react'
import man from '../../assets/man.png'
 import { Typewriter } from 'react-simple-typewriter'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'


const Home = () => {
  useGSAP(()=>{
    let tl1 = gsap.timeline();
    tl1.from(".line1",{
      y:80,
      duration:1,
      opacity:0
    })
    tl1.from(".line2",{
      y:80,
      duration:1,
      opacity:0
    })
    tl1.from(".line3",{
      y:80,
      duration:1,
      opacity:0
    })
    gsap.from(".righthome img",{
        x:200,
      duration:1,
      opacity:0
    })

  })
  return (
    <div className='flex w-[100%] h-[100%] max-[750px]:flex-col-reverse overflow-hidden' id='home'>
     <div className="lefthome w-[50%] h-[100vh] flex items-center justify-center max-[750px]:w-[100%] max-[750px]:h-[50vh]">
      <div className="text-[2vmax] flex flex-col items-start">
        <div className=" line1 text-white text-[0.8em]">I'M</div>
        <div className=" line2 text-[2.5em] font-[600] bg-gradient-to-r from-blue-400 via-cyan-400 to-white bg-clip-text text-transparent">DEVESH SAINI</div>
        <div className=" line3 text-white text-[1em]">
          <Typewriter
            words={["WEB DEVELOPER" , "SOFTWARE DEVELOPER"]}
            loop={false}
            cursor
            cursorStyle='|'
            typeSpeed={100}
            deleteSpeed={50}
            delaySpeed={500}
          />
        </div>
        <button   style={{ marginTop: '40px', padding: '10px 30px' }} className=' text-[18px] bg-[rgb(66,180,205)] rounded-[20px] border-[2px] border-[rgb(66,180,205)] transition-all duration-200 cursor-pointer hover:bg-transparent hover:text-[rgb(66,180,205)] '>HIRE ME</button>
      </div> 

     </div>
     <div className="righthome w-[50%] h-[100vh] flex items-center justify-center max-[750px]:w-[100%] max-[750px]:h-[50vh] max-[750px]:items-end">
      <img className='w-[60%] drop-shadow-[2px_2px_20px_rgb(116,201,225)]' src={man} alt="" />

     </div>
  </div>
  )
}

export default Home
