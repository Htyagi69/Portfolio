import React, { useEffect, useState } from 'react'
// npm i react-vertical-timeline-component
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import TimelineDot from '@mui/lab/TimelineDot';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import HotelIcon from '@mui/icons-material/Hotel';
import RepeatIcon from '@mui/icons-material/Repeat';
import Typography from '@mui/material/Typography';
import CTA from '../components/CTA'
import { skills,experiences } from '../skills'

function About() {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Run once at mount
    handleResize();

    // Listen for resize events
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);
          
    
    return (
        <section className='h-[340vh] mx-5'>
            {isMobile ? (<div><h1 className='sm:text-xl sm:leading-snug lg:text-5xl py-4 px-8 mt-12 font-semibold'>
                Hi, I'm <span className='text-blue-600 font-extrabold'>Harshit 👋</span>
            </h1>
            <div className='mt-5 flex flex-col gap-3 text-slate-500 mx-7'>
                <p>
                    Software Engineer from India, specializing in technical education through hands-
                    on experience and building application
                </p>
            </div>
            <div className='py-10 flex flex-col'>
                <h3 className='lg:text-xl mx-7 font-semibold'>My Skills</h3>
                <div className='mt-6 flex flex-wrap gap-12'>
                    {skills.map((skill, idx) => (
                        <div className='w-25 h-auto' key={idx}>
                            <div className='mx-6 bg-white rounded-2xl h-12 transition-transform transform-3d duration-600 hover:-translate-y-4 hover:scale-200  ease-in-out flex justify-center items-center'>
                                <img
                                    src={skill.imageUrl}
                                    alt={skill.name}
                                    className='w-1/2 lg:w-10 h-1/2 '
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className=' py-16'>
              <h3 className='lg:text-xl mx-7 font-semibold'>Work Experience</h3>
              <div className='mt-5 flex flex-col gap-3 text-slate-500 mx-7'>
                <p>
                    Software Engineer from India, specializing in technical education through hands-
                    on experience and building application
                </p>
            </div>
            <div className='mt-12  sm:flex-col justify-center ml-10 '> 
           { experiences.map((experience,index)=>(
                 <div key={experience.company_name} className='border-2 bg-amber-50 rounded-xl mt-3 w-96 h-'>
                   <p className='text-3xl'> {experience.title}</p><br/>
                   {experience.points.map((point, i) => (
    <li key={i} className="flex  gap-2 text-lg text-slate-300">
      <span className="text-blue-600 font-bold">→</span>
      {point}
    </li>
  ))}
                </div> 
            ))}
   
            </div>
            </div>
    <hr/>
    <CTA/></div>) : (<div><h1 className='sm:text-xl sm:leading-snug lg:text-5xl py-4 px-8 mt-12 font-semibold'>
                Hi, I'm <span className='text-blue-600 font-extrabold'>Harshit 👋</span>
            </h1>
            <div className='mt-5 flex flex-col gap-3 text-slate-500 mx-7'>
                <p>
                    Software Engineer from India, specializing in technical education through hands-
                    on experience and building application
                </p>
            </div>
            <div className='py-10 flex flex-col'>
                <h3 className='lg:text-xl mx-7 font-semibold'>My Skills</h3>
                <div className='mt-6 flex flex-wrap gap-12'>
                    {skills.map((skill, idx) => (
                        <div className='w-25 h-auto' key={idx}>
                            <div className='mx-6 bg-white rounded-2xl h-12 transition-transform transform-3d duration-600 hover:-translate-y-4 hover:scale-200  ease-in-out flex justify-center items-center'>
                                <img
                                    src={skill.imageUrl}
                                    alt={skill.name}
                                    className='w-1/2 lg:w-10 h-1/2 '
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className=' py-16'>
              <h3 className='lg:text-xl mx-7 font-semibold'>Work Experience</h3>
              <div className='mt-5 flex flex-col gap-3 text-slate-500 mx-7'>
                <p>
                    Software Engineer from India, specializing in technical education through hands-
                    on experience and building application
                </p>
            </div>
            <div className='mt-12 flex'> 
        
             <Timeline >

                 {/* {setIsLeft(!isLeft)} */}
                 <TimelineContent >
      { experiences.map((experience,index)=>(
            
      <TimelineItem key={experience.company_name+index} position={ index % 2 ===0 ? 'right':'left'}>
        <TimelineOppositeContent
          sx={{ m: 'auto 0' }}
          align="inherit"
          variant="body2"
          color="text.secondary"
        >
         {experience.date}
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineConnector />
         <TimelineDot color="inherit" className='w-20 h-20'>
                <img 
                  src={experience.icon} 
                  alt="img" className='w-18 h-18' 
                />
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        {/* <TimelineContent sx={{ py: '12px', px: 2 }} className={index % 2 ===0?'bg-red-300 rounded-2xl':'bg-blue-300 rounded-2xl'}> */}
        <TimelineContent sx={{ py: '12px', px: 1.79 }} className='bg-white rounded-2xl border-2 flex-col'>
          <Typography variant="h5" component="span" className='flex items-center' >
            {experience.title}  
          </Typography>
  <Typography component="div" className='flex  items-center flex-wrap ' >
    <ul className="list-none pl-0">
  {experience.points.map((point, i) => (
    <li key={i} className="flex  gap-2 text-lg text-slate-600">
      <span className="text-blue-600 font-bold">→</span>
      {point}
    </li>
  ))}
</ul>
  </Typography>
        </TimelineContent>
      </TimelineItem>
   
))}
</TimelineContent>
            </Timeline>
   
            </div>
            </div>
    <hr/>
    <CTA/></div>)
    }
        </section>
    )
}

export default About
