import React from 'react'
import { projects } from '../skills'
import CTA from '../components/CTA'
import { Link } from 'react-router-dom'
import { arrow } from '../assets/icons'

function Projects() {
    return (
        <section className='h-[200vh] mx-5'>
            <h1 className='sm:text-xl sm:leading-snug lg:text-5xl py-4 px-8 mt-12 font-semibold'>
                My <span className='text-blue-600 font-extrabold'>Projects 👋</span>
            </h1>
            <div className='mt-5 flex flex-col gap-3 text-slate-500 mx-7'>
                 <p className='text-slate-500 mt-2 leading-relaxed'>
        I've embarked on numerous projects throughout the years, but these are
        the ones I hold closest to my heart. Many of them are open-source, so if
        you come across something that piques your interest, feel free to
        explore the codebase and contribute your ideas for further enhancements.
        Your collaboration is highly valued!
      </p>
            </div>
            <div className='flex flex-wrap my-20 gap-16 ml-12'>
                 {projects.map((project)=>(
                    <div className='lg:w-[400px] w-full ' key={project.name}>
                        <div className='block-container w-12 h-12 '>
                            <div className={`btn-back rounded-xl ${project.theme}`}/>
                            <div className='btn-front rounded-xl flex justify-center items-center'>
                                <img src={project.iconUrl} alt="icon" className='w-1/2 h-1/2 object-contain z-1'/>
                            </div>
                        </div>
                        <div>
                            <p className='text-2xl'>{project.name}</p>
                            <p className='text-slate-500'>{project.description}</p>
                        </div>
                        <div>
                            <Link to={project.link}
                                target='_blank'
                                className=' text-blue-400 font-bold flex'
                            >Live Link
                            <img src={arrow} alt="img" /></Link>
                        </div>
                    </div>
                 ))}
            </div>
            <CTA/>
        </section>
    )
}

export default Projects
