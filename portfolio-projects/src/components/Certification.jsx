import { Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react'
import React from 'react'

const Certification = () => {
    const certifications=[
        {
            id:1,
            title:'Python Full Stack Web Development',
            issuer:'The Kiran Academy,Pune',
            date:'May 2026',
            link:'https://drive.google.com/file/d/1rDynErw-JAxSnILldKgDFVIcwYHZMM2i/view?usp=sharing',
            desc:'Trained in Python, HTML, CSS, JavaScript, React, MySQL, Django, REST APIs and system-based applications '
        },
        {
            id:2,
            title:'Cloud Application Developer',
            issuer:'Vinsys IT Service,Pune',
            date:'Dec 2025',
            link:'https://drive.google.com/file/d/12JQyJ99aEduToRSnTOobqVPu1wF8m5hf/view?usp=sharing',
            desc:'Trained in AWS cloud fundamentals and modern cloud technologies, with AWS Certified Cloud Practitioner (CLF-C02) certification and hands-on project experience.'
        },
        {
            id:3,
            title:'Java Full Satck',
            issuer:'NASSCOM',
            date:'Jan 2026',
            link:'https://drive.google.com/file/d/1ffJ1ee3RrfLcl0a6GLCjGF4W3YPhhudt/view?usp=sharing',
            desc:'Completed NASSCOM Fundamentals of Java Full Stack certification, learning Basic Java programming, HTML, and CSS for building foundational web applications.'
        }
    ]
  return (
    <section className='text-white py-20' id='certification'>
        <div className='max-w-7xl mx-auto lg:px-16'>
            <div className='mb-16'>
                <p className='text-primary text-sm uppercase tracking-widest mb-2 font-semibold'>Achivements</p>
                <h2 className='text-4xl md:text-5xl font-extrabold text-white'> 
                    Certifications
                </h2>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {certifications.map((cert)=>(
                    <div key={cert.id} data-aos ='zoom-in' className='group relative bg-[#11a3e] border border-[#1f1641] p-6 rounded-2xl transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px -5px_rgba(6,162,194,0,2)]'>
                        <div className='absolute -top-4 -right-4 bg-primary p-3 rounded-xl shadow-lg transform group-hover:rotate-12 transition-transform'>
                            <Award className='text-white' size={24}/>
                        </div>
                        <div className='flex items-center gap-4 mb-4 text-xs text-gray-400'>
                            <span className='flex items-center gap-1'>
                                <ShieldCheck size={14} className='text-primary'/>
                                {cert.issuer}
                            </span>
                            <span className='flex items-center gap-1'>
                                <Calendar size={14}/>
                                {cert.date}
                            </span>

                        </div>
                        <h3 className='text-xl font-bold mb-3 group-hover:text-primary transition-colors'>
                            {cert.title}
                        </h3>
                        <p className='text-gray-400 text-sm mb-6 line-clamp-2'>
                            {cert.desc}
                        </p>
                        <a href={cert.link} 
                         target='_blank'
                         rel='noopener noreferrer'
                        className='inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-white transition-colors border-b border-transparent hover:border-white pb-1'>
                            View Certificate <ExternalLink  size={14}/>
                        </a>
                    </div>
                ))}

            </div>
        </div>

    </section>
  )
}

export default Certification