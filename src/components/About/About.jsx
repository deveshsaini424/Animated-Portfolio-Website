import React from 'react'
import Card from '../Card/Card'
import mern from '../../assets/mern.png'
import git from '../../assets/git.png'
import java from '../../assets/javascr.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)


const About = () => {
  useGSAP(()=>{
    gsap.from(".circle",{
      x:-100,
      duration:1,
      opacity:0,
      scrollTrigger:{
        trigger:".circle",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
    })
    gsap.from(".line",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".line",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
    })
    gsap.from(".aboutdetails h1",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutdetails h1",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
    })
    gsap.from(".aboutdetails ul",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutdetails ul",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
    })
    gsap.from(".rightabout",{
      x:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".rightabout",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
    })
  })
  return (
    <div className='w-[100%] h-[100%] flex max-[750px]:flex-col overflow-hidden' id="about">
      <div className=" leftabout w-[50%] h-[100vh] flex items-center justify-center gap-[40px] max-[750px]:w-[100%] max-[750px]:p-[10%]">
        <div className="circle-line flex items-center justify-center flex-col">
          <div className=" circle w-[60px] h-[60px] rounded-[50px] bg-[#7ad7ea] shadow-[2px_2px_20px_#7ad7ea]"></div>
          <div className=" line w-[2px] h-[120px] bg-white"></div>
          <div className=" circle w-[60px] h-[60px] rounded-[50px] bg-[#7ad7ea] shadow-[2px_2px_20px_#7ad7ea]"></div>
          <div className=" line w-[2px] h-[120px] bg-white"></div>
          <div className=" circle w-[60px] h-[60px] rounded-[50px] bg-[#7ad7ea] shadow-[2px_2px_20px_#7ad7ea]"></div>
        </div>
        <div className="aboutdetails flex flex-col gap-[40px]">
          <div className="info ">
            <h1 className=' text-[30px] font-[600] bg-gradient-to-r from-[rgb(198,42,96)] to-white bg-clip-text text-transparent' >PERSONAL INFO</h1>
            <ul>
              <li className='text-white'>
                <span className='text-[#7ad7ea]' >NAME</span> : DEVESH SAINI
              </li>
              <li className='text-white'>
                <span className='text-[#7ad7ea]' >AGE</span> : 21 YERAS
              </li>
              <li className='text-white'>
                <span className='text-[#7ad7ea]' >GENDRE</span> : MALE
              </li>
              <li className='text-white'>
                <span className='text-[#7ad7ea]' >LANGUAGE KNOWN</span> : HINDI,ENGLISH
              </li>
            </ul>
          </div>

             <div className="info">
            <h1 className=' text-[30px] font-[600] bg-gradient-to-r from-[rgb(198,42,96)] to-white bg-clip-text text-transparent' >EDUCATION</h1>
            <ul>
              <li className='text-white'>
                <span className='text-[#7ad7ea]' >DEGREE</span> :BCA
              </li>
              <li className='text-white'>
                <span className='text-[#7ad7ea]' >COLLAGE</span> :VIDYA INSTITUE OF CREATIVE TEACHING
              </li>
              <li className='text-white'>
                <span className='text-[#7ad7ea]' >CGPA</span> : 7.5
              </li>
            </ul>
          </div>

             <div className="info">
            <h1 className=' text-[30px] font-[600] bg-gradient-to-r from-[rgb(198,42,96)] to-white bg-clip-text text-transparent' >SKILLS</h1>
            <ul>
              <li className='text-white'>
              MERN STACK WEB DEVELOPER
              </li>
              <li className='text-white'>
              JAVASCRIPT
              </li>
              <li className='text-white'>
              GIT & GITHUB  </li>
            </ul>
          </div>
        </div>
       
      </div>
      <div className="rightabout w-[50%] h-[100vh] flex items-center justify-center flex-col gap-[20px] max-[750px]:w-[100%] ">
      <Card title="MERN STACK WEB DEVELOPER" image={mern}/>
      <Card title="JAVASCRIPT" image={java}/>
      <Card title="GIT & GITHUB" image={git}/>
      </div>
       
    </div>
  )
}

export default About
