import React from 'react'
import proj1 from '../assets/proj1.png'
import proj2 from '../assets/proj2.png'
import proj3 from '../assets/proj3.png'
import { ExternalLink } from 'lucide-react';

const Project = () => {
    const projects=[
        {
            id:1,
            img:proj1,
            title:'GlamOn Beauty & Makeup Booking System',
            desc:' Developing a full-stack beauty and makeup booking platform using Django REST Framework and React.js. Designed normalized MySQL schemas and optimized queries using Django ORM for efficient data retrieval. ',
            tech:['Python, Django, REST APIs, MySQL, React.js'],
            link:'Ongoing Project'
        },
        {
            id:2,
            img:proj2,
            title:'AWS Storage Management & Automation ',
            desc:' Automated EBS snapshot creation and lifecycle retention using AWS CLI, Python scripts, and Linux Cron jobs.Enabled Amazon S3 versioning to support file backup, recovery, and change tracking. ',
            tech:['AWS EC2, S3, Python, Linux (Cron)'],
            link:'https://github.com/Monali-19/AWS-STORAGE-MANAGEMENT-AUTOMATION'
        },
        {
            id:3,
            img:proj3,
            title:'Bank Accounts Management System (BE)',
            desc:'  Designed a Java-based backend system to handle banking operations with reliable transaction processing. Implemented core features including account creation, deposits, withdrawals, and balance management using JDBC.',
            tech:['Java, MySQL'],
            link:'https://github.com/Monali-19/Bank_Management_System'
        },
        
    ]
  return (
    <section className='py-16 bg-gray-900' id='projects'>
      <div className='container mx-auto px-4 max-w-7xl'>
        <div className='text-center mb-10'>
            <h2 className='text-4xl md:text-5xl text-white font-extrabold'>Projects.</h2>
            <div className='w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl '></div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6'>
                {projects.map((project)=>(
                    <div key={project.id}
                    className='bg-gray-800 rounded-lg overflow-hidden shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300'>
                       <img src={project.img} alt={project.title} 
                       className='w-full h-44 object-cover hover:opacity-90 transition-opacity duration-300'/>
                       <div className='p-4'>
                        <h3 className='text-lg font-semibold text-white group-hover:text-primary transition-colors'>
                            {project.title}
                        </h3>
                        <p className='text-gray-400 text-sm mt-1'>
                            {project.desc}
                        </p>
                        <a href={project.link} 
                         target='_blank'
                         rel='noopener noreferrer'
                        className='inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-white transition-colors border-b border-transparent hover:border-white pb-1'>
                            View Project <ExternalLink  size={14}/>
                        </a>
                        <div className='flex flex-wrap gap-1.5 mt-3'>
                            {project.tech.map((tec,idx)=>(
                              <span key={idx} 
                              className='text-xs px-2 py-0.5 bg-gray-700 text-gray-300 rounded hover:bg-primary hover:text-white transition-colors duration-300'>
                               {tec}  
                              </span>
                            ))}
                            
                        </div>
                       </div>
                    </div>
                ))}

            </div>
        </div>
      </div>
    </section>
  )
}

export default Project