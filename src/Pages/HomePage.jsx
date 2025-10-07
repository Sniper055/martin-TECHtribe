import React from 'react'
import Hero from '../Components/Hero'
import Main from '../Components/Main'
import JobLists from '../Components/JobLists'
const HomePage = () => {
  return (
   <>
   <Hero/>
   <Main/>
   <JobLists isHome = {true}/>
   </>
  )
}

export default HomePage