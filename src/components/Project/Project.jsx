import React from 'react'
import Card from '../Card/Card'
import ems from '../../assets/ems.png'
import music from '../../assets/music.png'
import netflix from '../../assets/netflix.png'
import walmart from '../../assets/walmart.png'
import deolite from '../../assets/deolite.png'
import internship from '../../assets/internship.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

const Project = () => {
  useGSAP(()=>{
       gsap.from(".para",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".para",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"top 30%"
      }
    })
       gsap.from(".slider",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".slider",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"top 30%"
      }
    })

  })
  return (
    <div className=' w-[100%] h-[100vh] flex items-center justify-center flex-col overflow-hidden' id="project">
     <h1 className=' para  text-[4vmax] font-[600] text-center bg-gradient-to-r from-[rgb(198,42,96)] to-white bg-clip-text text-transparent'>EXPIRENCED IN PROJECTS AND CERTIFICATES</h1>
     <div style={{padding: '20px'}} className="slider w-[90%] h-[300px] [scrollbar-width:none] [-webkit-scrollbar:none]  flex items-center overflow-x-scroll overflow-y-hidden gap-[30px]">
      <Card title="MUSIC PLAYER" image={music}/>
      <Card  title="NETFLIX UI" image={netflix}/>
      <Card  title="EMPLOYEE MANAGEMENT SYSTEM" image={ems}/>
      <Card  title="SDE INTERNSHIP" image={internship}/>
      <Card  title="WALMART JOB SIMULATION" image={walmart}/>
      <Card  title="DELOITTE TECHNOLOGY SIMULATION" image={deolite}/>
      
     </div>
    </div>
  )
}

export default Project
