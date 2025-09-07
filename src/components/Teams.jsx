import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'

const Teams = () => {
  return (
    <div className='flex flex-col items-center gap-5 px-4 sm:px-12 lg:px-24 xl:px-40 pt-20 text-gray-800 dark:text-white z-50'>
        <Title title='Meet the team' desc='A passinate team of digital experts dedicated to your brands success'/>

        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8'>
            {
                teamData.map((team,index)=>(
                    <div key={index} className='flex max-sm:flex-col items-center gap-5 p-4
                     rounded-xl border border-gray-500 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-xl shadow-gray-400 dark:shadow-white/5 hover:scale-105 transition-all duration-500 z-10'>
                        <img src={team.image} className='w-12 h-12 rounded-full z-10' alt="" />
                        <div className='flex-1'>
                            <h3 className='font-bold text-sm'>{team.name}</h3>
                            <p className='text-xs opacity-60'>{team.name}</p>
                        </div>
                     </div>
                ))
            }
        </div>
    </div>
  )
}

export default Teams