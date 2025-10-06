import { useRef } from 'react'
import{Link} from 'react-scroll'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Nav = () => {
  let menu = useRef()
  let mobile = useRef()
  useGSAP(()=>{
    let tl = gsap.timeline()
    tl.from("nav h1",{
      y:-100,
      duration:1,
      opacity:0
    })
    tl.from("nav ul li",{
       y:-100,
      duration:1,
      opacity:0,
      stagger:1
    })
  })
  const toggleMobileMenu = ()=>{
    if (mobile.current){
      if(mobile.current.style.transform === 'translateX(0%)'){
        mobile.current.style.transform = 'translateX(100%)'
      } else{
        mobile.current.style.transform = 'translateX(0%)'
      }

    }
  }
  
  return (
    <nav className=' z-[20px] font-display flex justify-between items-center bg-[rgb(17, 22, 23)] w-[100%] h-[80px] p-[40px] fixed top-0'>
        <h1 className='text-[30px] font-[600] bg-gradient-to-r from-blue-400 via-cyan-400 to-white bg-clip-text text-transparent'>PORTFOLIO</h1>
        <ul className='max-[750px]:hidden flex items-center justify-center gap-[20px] text-white text-[20px]'>
         <Link to="home" smooth={true} activeClass='border-b-2 border-white text-cyan-300'spy={true} duration={500}className='hover:text-cyan-300 hover:border-b-2 hover:border-white'><li>Home</li></Link>
         <Link to="about" smooth={true} activeClass='border-b-2 border-white text-cyan-300' spy={true} duration={500}className='hover:text-cyan-300 hover:border-b-2 hover:border-white'><li>About</li></Link>
         <Link to="project"smooth={true} activeClass='border-b-2 border-white text-cyan-300'spy={true} duration={500}className='hover:text-cyan-300 hover:border-b-2 hover:border-white'><li>Project</li></Link>
         <Link to="contact"smooth={true} activeClass='border-b-2 border-white text-cyan-300'spy={true} duration={500}className='hover:text-cyan-300 hover:border-b-2 hover:border-white'><li>Contact</li></Link>
        </ul>
       <div className=" max-[750px]:flex hidden items-center justify-center flex-col gap-[8px]" 
          ref={menu} onClick={toggleMobileMenu}  >
            <div className="w-[50px] h-[2px] bg-[#F0F8FF]"></div>
            <div className="w-[50px] h-[2px] bg-[#F0F8FF]"></div>
            <div className="w-[50px] h-[2px] bg-[#F0F8FF]"></div>
        </div>
        <ul className=' text-white absolute top-[88px] w-[100%] h-[100vh] right-0 bg-[rgba(17, 20, 23, 0.476)] transition-transform duration-500 backdrop-blur-[7px] flex flex-col text-[24px] justify-center items-center gap-[40px]' ref={mobile} style={{transform: 'translateX(100%)'}} >
         <Link to="home" smooth={true} activeClass='border-b-2 border-white text-cyan-300'spy={true} duration={500}><li className=' hover:text-cyan-300 hover:border-b-2 hover:border-white'>Home</li></Link>
         <Link to="about" smooth={true} activeClass='border-b-2 border-white text-cyan-300' spy={true} duration={500}><li className=' hover:text-cyan-300 hover:border-b-2 hover:border-white'>About</li></Link>
         <Link to="project"smooth={true} activeClass='border-b-2 border-white text-cyan-300'spy={true} duration={500}><li className=' hover:text-cyan-300 hover:border-b-2 hover:border-white'>Project</li></Link>
         <Link to="contact"smooth={true} activeClass='border-b-2 border-white text-cyan-300'spy={true} duration={500}><li className=' hover:text-cyan-300 hover:border-b-2 hover:border-white'>Contact</li></Link>
        </ul>
    </nav> 
    
  )
}

export default Nav
