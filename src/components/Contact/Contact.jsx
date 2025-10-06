import React from 'react'
import contact from "../../assets/contact.png"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

const Contact = () => {
  useGSAP(()=>{
       gsap.from(".leftcontact img",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".leftcontact img",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"top 30%"
      }
    })
       gsap.from("form",{
      x:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:"form",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"top 30%"
      }
    })

  })
  return (
    <div className='h-[100%] w-[100%] flex max-[750px]:flex-col overflow-hidden' id="contact">
        <div className="leftcontact w-[50%] h-[100vh] flex items-center justify-center max-[750px]:w-[100%] max-[750px]:h-[50vh]">
          <img className=' w-[50%]  drop-shadow-[2px_2px_10px_rgb(87,196,220)] max-[750px]:w-[70%]' src={contact} alt="" />
        </div>
        <div className="rightcontact w-[50%] h-[100vh] max-[750px]:w-[100%] max-[750px]:justify-center max-[750px]:items-center max-[750px]:flex">
          <form action="https://formspree.io/f/mpwyrokj" method="POST" style={{marginTop: "80px"}} className='h-[80%] w-[80%] bg-[rgb(19,25,29)] shadow-[2px_2px_10px_black,2px_2px_20px_black] flex items-center justify-center flex-col gap-[20px] rounded-[20px] hover:shadow-[2px_2px_10px_rgb(105,208,215),2px_2px_20px_rgb(105,208,215)] '>
            <input style={{padding:"20px"}} className='  outline-none bg-white w-[80%] h-[50px] rounded-[20px] border-[2px] border-[rgb(105,208,215)]' name='Username' type="text" placeholder='Name' />
            <input style={{padding:"20px"}} className=' outline-none  bg-white w-[80%] h-[50px] rounded-[20px] border-[2px] border-[rgb(105,208,215)]' name='Email' type="email" placeholder='email' />
            <textarea style={{padding:"20px"}} className=' outline-none bg-white w-[80%] h-[200px] rounded-[20px] border-[2px] border-[rgb(105,208,215)]' name="message" id="textarea" placeholder='message me' ></textarea>
            <input className=' outline-none w-[100px] h-[50px] text-[20px] rounded-[20px] border-[2px] border-[rgb(105,208,215)] flex items-center justify-center bg-[rgb(105,208,215)] cursor-pointer transform-all duration-300 hover:bg-transparent hover:text-[rgb(105,208,215)]' type="submit" value="Submit" />
          </form>
        </div>
    </div>
  ) 
}

export default Contact
