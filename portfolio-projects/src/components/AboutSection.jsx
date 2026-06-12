import React from 'react'
import monali from '../assets/monali.png'

const AboutSection = () => {
    return (
        <section
            className='text-white mt-16 relative overflow-hidden'
            id='about'
        >
            <div className='max-w-7xl mx-auto px-4 md:grid md:grid-cols-2 gap-12 items-center py-16 xl:px-16 relative z-10'>

                {/* Left Side Content */}
                <div data-aos='fade-right'>
                    <h2 className='text-4xl md:text-5xl font-extrabold text-white mb-6'>
                        More <span>About</span> Me
                    </h2>

                    <p className='text-gray-400 text-base lg:text-lg mb-10 leading-relaxed'>
                        Computer Science Engineering graduate with practical
                        experience in Python Full Stack Development, REST APIs,
                        MySQL, and Cloud Application Development.
                        <br />
                        <br />
                        Skilled in Python, SQL, and web implementation concepts
                        with strong analytical and problem-solving abilities.
                        Eager to learn and contribute to scalable software
                        solutions as a Python Full Stack Web Developer.
                    </p>

                    <div className='grid grid-cols-2 gap-6 max-w-xl'>
                        <div className='text-center rounded-2xl bg-[#111a3e] border border-[#1f1641] p-5 transition-all duration-300 hover:border-primary/50'>
                            <h3 className='text-primary font-bold text-2xl md:text-3xl'>
                                +15
                            </h3>
                            <p className='text-xs text-gray-400 uppercase tracking-wider mt-0.5'>
                                Skills
                            </p>
                        </div>

                        <div className='text-center rounded-2xl bg-[#111a3e] border border-[#1f1641] p-5 transition-all duration-300 hover:border-primary/50'>
                            <h3 className='text-primary font-bold text-2xl md:text-3xl'>
                                +5
                            </h3>
                            <p className='text-xs text-gray-400 uppercase tracking-wider mt-0.5'>
                                Projects
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Side Image */}
                <div
                    className='flex justify-center lg:justify-end mt-10 md:mt-0'
                    data-aos='fade-left'
                >
                    <div className='relative w-64 h-64 md:w-96 md:h-96'>
                        {/* <div className='absolute inset-0 z-0 rounded-full border border-primary shadow-lg translate-x-4 translate-y-4'></div> */}
                         <div className="absolute w-[110%] h-[110%] bg-cyan-400 opacity-40 blur-3xl rounded-full"></div>

                        <div className='relative z-10 w-full h-full bg-[#111a3e] rounded-full overflow-hidden border border-[#1f1641]'>
                            <img
                                src={monali}
                                alt='Monali'
                                className='w-full h-full object-cover transition-transform duration-500 hover:scale-110'
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default AboutSection