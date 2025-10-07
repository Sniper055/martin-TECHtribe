import React from 'react'

const Hero = () => {
    
  return (
    <section id="hero" className='bg-gradient-to-r from-violet-100 to-indigo-100'>
        <div className='text-black '>
            <h1 className='font-lg text-3lg text-indigo-600'> Where Coders, Creators, and Innovators Get Hired

</h1>
        <p className='text-center'>Find your next tech opportunity—where innovation meets ambition.</p>
        <form className='text-center' action="search">
            
                <input className='search rounded-md' type="search" placeholder='search jobs.... ' />
           
            <button className='btn rounded-md bg-blue'>Search</button>
        </form>
        </div>

        
    </section>
  )
}

export default Hero