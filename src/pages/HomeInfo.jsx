import React from 'react'
import { Link } from 'react-router-dom';
import {arrow} from '../assets/icons'

const InfoBox=({text,link,btntext})=>(
    <div className='bg-blue-600 p-6 text-white flex flex-col rounded-2xl'>
        <h1 className=' mb-3'>{text}</h1>
       <Link to={link} className='lg:w-[25%] py-3 rounded-lg bg-white text-blue-500 text-center font-semibold sm:w-1/2 w-[40%] -bottom-5 absolute mx-auto right-0 left-0 flex justify-center items-center gap-3'>
       {btntext}
       <img src={arrow} alt="img"  className='w-7 h-4 object-contain mt-1 ' />
       </Link>
    </div>
)
const renderContent={
    1:(
        <h1 className='sm:text-xl sm:leading-snug text-center  py-4 px-8 text-white mx-5 bg-blue-600 rounded-2xl'>
            Hi, I am <span className='font-semibold'>Harshit 👋</span>
            <br />
             <p className='text-sm p-1'>A <span className='font-semibold'>Software Engineer</span> from Bharat</p>
        </h1>

    ),
    2:(
       <InfoBox 
       text="Always eager to explore emerging technologies and expand my developer toolkit. 🧑‍🏫"
       link="/about"
       btntext="Learn more"/>
    ),
    3:(
        <InfoBox 
       text="Working  on some real world Projects and cool skills 🧑‍💻"
       link="/projects"
       btntext="Visit my Portfolio"/>
    ),
    4:(
        <InfoBox 
       text="Need  a Project done or Looking for a dev? I'm just keystrokes away 🚀"
       link="/contact"
       btntext="Let's connect"/>
    ),
}

function HomeInfo({currentStage}) {
    return  renderContent[currentStage] || null;
    // <div>
    //        {/* <p>Hello, I am Harshit 👋</p> */}
    // </div>
}

export default HomeInfo
