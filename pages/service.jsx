import React, { useEffect, useRef } from 'react'
import { AiOutlineCheck } from 'react-icons/ai';
import { useRouter } from "next/router";
import Head from "next/head";

const service = () => {
    const router = useRouter();

    return (
        <div>
            <Head>
                <title>Professional Cleaning Services | Make Your Space Sparkle - Company ADN Commercial Cleaning</title>
                <meta
                    name='description'
                    content='Elevate your environment with our tailored cleaning solutions. From homes to offices, our professional cleaners deliver superb results, boosting the appeal of your space. Discover how we make cleanliness a priority with Company ADN Commercial Cleaning.'
                />
                <link
                    rel="canonical"
                    href={`${process.env.NEXT_PUBLIC_STRIPE_API_PORT}/service`}
                    key="canonical"
                />
            </Head>
            <section className="md:min-h-screen h-96 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/Background.png")`,
                backgroundSize: '100% 100%'
            }}>
                <div className=" px-2 md:px-0 md:max-w-7xl mx-auto w-full flex flex-col justify-start items-start md:items-start text-white text-center md:text-left">
                    <h1 className='text-3xl md:text-[40px] font-bold '>Welcome to our Cleaning Service</h1>
                    <p className='md:text-base text-sm font-normal pt-5'>Make Your Place Sparkle, Boost Your Business: Superb Cleaning Made Just for You!</p>
                    <button className='md:py-3 md:px-10 py-2 px-8 bg-custom-darkGreen mt-4 md:mt-6' onClick={() => router.push('/contact')}>KNOW MORE</button>
                </div>
            </section>
            <section className=" md:pt-14 pt-10 md:pb-14 pb-10 bg-custom-darkGreen md:min-h-[calc(100vh-7rem)]  min-h-[calc(100vh-5rem)] w-full ">
                <div className='  px-2 md:px-0 h-full max-w-7xl mx-auto grid md:grid-cols-2 gap-4 md:gap-3'>

                    <div className='w-full h-full  px-2 md:px-4 flex text-white flex-col justify-center gap-8 text-center md:text-left items-center md:items-start'>
                        <p className='uppercase md:text-base text-sm font-semibold text-white'>Our Services</p>
                        <h2 className=' font-semibold text-3xl md:text-4xl text-white'>Our professional Cleaning services</h2>
                        <p className='md:text-base text-sm text-white font-normal'>The Clean Space wants to be the best cleaning company in the UK. Our goal is to make workplaces better for our customers,
                            our team, and the environment.</p>
                        <div className='space-y-2'>
                            <div className='flex'>
                                {/* items-center */}
                                <div className='w-10 mt-[5px]'>
                                    <AiOutlineCheck />
                                </div>
                                <p className='md:text-base text-sm text-white font-normal '>Exemplary Expertise: Entrust your space to our professional cleaning services, where expertise meets excellence.
                                </p>
                            </div>
                            <div className='flex'>
                                {/* items-center */}
                                <div className='w-10 mt-[5px]'>
                                    <AiOutlineCheck />
                                </div>
                                <p className='text-white md:text-base text-sm font-normal '>Exemplary Expertise: Entrust your space to our professional cleaning services, where expertise meets excellence.
                                </p>
                            </div>
                        </div>

                        <button className='md:py-3 md:px-10 py-2 px-8 bg-white text-custom-darkGreen mt-4 md:mt-6' onClick={() => router.push('/contact')}>Learn More </button>
                    </div>
                    <div className='w-full h-full space-y-8 '>
                        <div className=' h-[300px] md:w-[70%] flex justify-center items-center relative'>
                            <img src="/service1.png" alt="" className=' w-full h-full  object-cover' />
                            <div className='absolute w-[70%] bg-white p-10 md:top-[50%] md:translate-y-[-50%] md:right-[-25%] space-y-2'>
                                <h3 className='font-bold md:text-base text-sm text-custom-black'>Contract Cleaning Services</h3>
                                <p className='md:text-base text-sm font-normal text-custom-black'>The Clean Space always does a great job cleaning. We provide good cleaning services that are worth the money.</p>
                                <p className='md:text-base text-sm font-normal text-custom-black'>Learn More</p>
                            </div>
                        </div>
                        <div className=' h-[300px] md:w-[70%] flex justify-center items-center relative'>
                            <img src="/service1.png" alt="" className=' w-full h-full  object-cover' />
                            <div className='absolute w-[70%] bg-white p-10 md:top-[50%] md:translate-y-[-50%] md:right-[-25%] space-y-2'>
                                <h3 className='font-bold md:text-base text-sm text-custom-black'>Reset & Replenish Cleaning Services</h3>
                                <p className='md:text-base text-sm text-custom-black font-normal'>Effective Deep Cleaning that Replenishes the Space’s Natural Biome with Good Bacteria After Every Clean.</p>
                                <p className='md:text-base text-sm text-custom-black font-normal'>Learn More</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className=" md:pt-14 pt-10 md:pb-14 pb-10 flex items-center bg-custom-light md:min-h-[calc(100vh-7rem)]  min-h-[calc(100vh-5rem)] w-full ">
                <div className='  px-2 md:px-0 h-full max-w-7xl mx-auto grid md:grid-cols-2 gap-4 md:gap-3'>
                    <div className=' h-full w-full  grid grid-cols-2 gap-8'>
                        <div className='w-full h-full grid grid-cols-1 gap-8'>
                            <img src="/service2.png" alt="" className='w-full h-[200px] md:h-[300px] object-cover' />
                            <img src="/service3.png" alt="" className='w-full h-[200px] md:h-[300px] object-cover' />
                        </div>
                        <div className='w-full h-full space-y-8'>
                            <img src="/service4.png" alt="" className='w-full h-[300px] md:h-[450px] object-cover' />
                            <div className='w-full h-[100px] md:h-[150px] text-white p-6 md:p-8 flex flex-col justify-center bg-black'>
                                <p className='text-xl md:text-2xl font-bold'>1,586</p>
                                <p className='text-md md:text-xl font-semibold'>Coming Soon</p>
                            </div>
                        </div>
                    </div>
                    <div className='w-full h-full  px-2 md:px-4 flex text-black flex-col justify-center gap-8 text-center md:text-left items-center md:items-start'>
                        <p className='uppercase md:text-base text-sm font-semibold text-custom-black'>Our Work</p>
                        <h2 className=' font-semibold text-3xl md:text-4xl text-custom-black'>Unmatched Excellence in Commercial Cleaning Solutions</h2>
                        <p className='md:text-base text-sm text-custom-black font-normal'>{`Elevate your business environment with our unrivaled expertise – where cleanliness meets excellence in every corner.`}</p>
                        <div>
                            <img src="/service5.png" alt="" />
                        </div>
                    </div>
                </div>
            </section>

            <section className=" md:pt-14 pt-10 md:pb-14 pb-10 flex items-center bg-custom-light  w-full ">
                <div className='  px-2 md:px-0 h-full max-w-7xl mx-auto gap-4 md:gap-3'>
                    <div className='w-full grid md:grid-cols-2  text-center md:text-left'>
                        <div className='w-full space-y-4'>
                            <p className='font-bold md:text-base text-sm text-custom-black'>Why Choice Us</p>
                            <h2 className='text-3xl md:text-4xl font-bold text-custom-black'>Our Cleaning Company Service Benefits</h2>
                        </div>
                        <div>
                            <p className=' md:text-base text-sm text-custom-black font-normal mt-10'>We work together as a team. We are a group of positive, hardworking people with similar values. Our goal is to do a great job
                                and build a successful cleaning business together.</p>
                        </div>
                    </div>
                    <div className='w-full  grid md:grid-cols-3 mt-8 gap-6'>
                        <div className='flex items-center gap-4 bg-custom-darkGreen p-6 text-white'>
                            <div className='w-32'>
                                <img src="/service6.png" alt="" />
                            </div>
                            <div className='space-y-4'>
                                <p className='font-bold  md:text-base text-sm text-white'>Impeccable Cleanliness</p>
                                <p className='md:text-base text-sm font-normal text-white'>Rely on our cleaning company for a pristine environment. </p>
                            </div>
                        </div>
                        <div className='flex items-center gap-4 bg-custom-darkGreen p-6 text-white'>
                            <div className='w-32'>
                                <img src="/service7.png" alt="" />
                            </div>
                            <div className='space-y-4'>
                                <p className='font-bold  md:text-base text-sm text-white'>Time-Efficient Solutions</p>
                                <p className=' md:text-base text-sm font-normal text-white'>Save valuable time with our efficient cleaning services.
                                </p>
                            </div>
                        </div>
                        <div className='flex items-center gap-4 bg-custom-darkGreen p-6 text-white'>
                            <div className='w-32'>
                                <img src="/service8.png" alt="" />
                            </div>
                            <div className='space-y-4'>
                                <p className='font-bold  md:text-base text-sm text-white'>Customized Packages</p>
                                <p className=' md:text-base text-sm font-normal text-white'>Enjoy flexibility with our tailored cleaning packages.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default service