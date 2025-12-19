import React from 'react'
import { Link } from 'react-router-dom'
function CTA() {
    return (
        <section className='flex  justify-center flex-wrap gap-4 mt-12 mb-34'>
            <h1 className='text-5xl font-bold'>Have a project in you Mind?</h1><br /> <br/><br/> <br/>
            <Link to="/contact"  className='w-34 bg-blue-600  rounded-xl pl-43 pr-45 pt-3 pb-3 text-2xl flex justify-center items-center mb-34'> Contact</Link>
        </section>
    )
}

export default CTA
