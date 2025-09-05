import React from 'react'
import Title from './Title'
import assets from '../assets/assets'

const OurWork = () => {
    const wordData = [
        {
        title:'Mobile app marketing',
        description:'We turn bold ideas into powerfull digital solutions that connect , engage...',
        image:assets.work_mobile_app
        },
        {
            title:'Dashboard management',
            description:'We help you execute your plan and deliver results.',
            image:assets.work_dashboard_management
        },
        {
            title:'Fitness app promotion',
            description:'We help you create a marketing strategy that drives results.',
            image:assets.work_fitness_app
        }
]
  return (
    <div id='our-work' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-30 text-gray-900 dark:text-white z-50'>
        <Title title='Our latest work' desc='From stategy t execution , we craft digital solutions that move your business forward.'/>
        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl'>
            {
                wordData.map((work,index)=>(
                    <div key={index} className='hover:scale-105 duration-500 transition-all cursor-pointer'>
                        <img src={work.image} className='w-full rounded-xl' alt="" />
                        <h3 className='mt-3 mb-2 text-lg font-semibold'>{work.title}</h3>
                        <p className='text-sm opacity-60 w-5/6'>{work.description}</p>
                    </div>
                ))
            }

        </div>
    </div>
  )
}

export default OurWork