import React from 'react'
import { useRouter } from "next/router";
import Head from "next/head";

const About = () => {
    const router = useRouter();
    return (
        <div>
            <Head>
                <title>Professional Commercial Cleaning Services | ADN Commercial Cleaning Company</title>
                <meta
                    name='description'
                    content='Discover expert commercial cleaning solutions tailored to your business needs. ADN Commercial Cleaning Company delivers impeccable results with minimal disruption. Explore our services today!'
                />
                <link
                    rel="canonical"
                    href={`${process.env.NEXT_PUBLIC_STRIPE_API_PORT}/about`}
                    key="canonical"
                />
            </Head>
            <section className="md:min-h-screen h-96 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/Background.png")`,
                backgroundSize: '100% 100%'
            }}>
                <div className=" px-2 md:px-0 max-w-7xl mx-auto flex flex-col justify-center items-center md:items-start text-white text-center md:text-left">
                    <h1 className='text-3xl	md:text-[40px] font-bold text-white'>About Us</h1>
                    <h1 className='md:text-base text-sm font-normal pt-5 text-white'>At ADN Commercial Cleaning Company, we've been providing expert commercial cleaning services.</h1>
                    <p className='md:text-base text-sm font-normal pt-5 text-white'>
                        We've assisted clients across various industries and forged strong, long-term relationships. Understanding your desire
                        for clean and welcoming premises for both staff and customers, we prioritize delivering top-notch commercial
                        cleaning services with minimal disruption to your regular business. Explore our range of Commercial Cleaning
                        services below to see how ADN Commercial Cleaning Company can help maintain a clean and inviting space for
                        you.</p>
                    <button className='md:py-3 md:px-10 py-2 px-8 bg-custom-darkGreen mt-4 md:mt-6' onClick={() => router.push('/contact')}>KNOW MORE</button>
                </div>
            </section>
            <section className=" flex items-center md:pt-14 pt-14 md:pb-20 pb-10 bg-custom-light md:min-h-[calc(100vh-7rem)]  min-h-[calc(100vh-5rem)] w-full ">
                <div className='  px-2 md:px-0 h-full max-w-7xl mx-auto grid md:grid-cols-2 gap-2 md:gap-0'>
                    <div className='w-full h-full '>
                        <div className=' w-full h-full  flex justify-center items-center relative'>
                            <img src="/about1.png" alt="" className=' h-[350px] md:h-[500px]  object-cover' />
                            <img src="/about2.png" alt="" className=' h-[250px] md:h-[400px] absolute left-0 md:-left-6 md:bottom-[-20%] -bottom-6 object-cover' />
                        </div>
                    </div>
                    <div className='w-full h-full  px-2 md:px-4 flex flex-col justify-between text-center md:text-left items-center md:items-start'>
                        <p className='uppercase md:text-base text-sm  font-semibold text-custom-black'>About us</p>
                        <h2 className='font-semibold text-3xl md:text-4xl text-custom-black'>We're delighted to showcase our professional Cleaning services</h2>
                        <p className=' text-gray-600'>We get ideas for making things better and growing from our traditions and beliefs. They are like a guide for us,
                            helping us always get better and keep moving forward.</p>
                        <div className=' md:space-y-2'>
                            <p className='md:text-base text-sm font-semibold text-custom-black'>High Quality</p>
                            <p className='md:text-base text-sm text-gray-600 font-normal'>We promise to provide really good cleaning services that you can trust. We will do it with honesty, always be on
                                time, and make sure it's worth the money you spend.</p>
                        </div>
                        <div className=' md:space-y-2'>
                            <p className='md:text-base text-sm font-semibold text-custom-black'>Customer Service</p>
                            <p className='md:text-base text-sm text-gray-600 font-normal'>We want to always do a really good job and make our clients really happy. We will not just meet their needs but
                                go beyond what they expect from us.</p>
                        </div>
                        <button className='md:py-3 md:px-10 py-2 px-8 bg-custom-darkGreen mt-4 md:mt-6 text-white' onClick={() => router.push('/contact')}>Learn More </button>
                    </div>
                </div>
            </section>
            <section className=" md:pt-14 pb-14 flex items-center bg-custom-light md:min-h-[calc(100vh-7rem)]  min-h-[calc(100vh-5rem)] w-full  ">
                <div className='  px-2 md:px-0 h-full max-w-7xl mx-auto grid md:grid-cols-2'>

                    <div className='w-full h-full  px-2 md:px-4 flex flex-col justify-between text-center gap-3 md:gap-0 md:text-left items-center md:items-start'>
                        <p className='uppercase md:text-base text-sm  font-semibold text-custom-black'>Our Vision</p>
                        <h3 className=' font-semibold text-3xl md:text-4xl text-custom-black'>committed to delivering exceptional results</h3>
                        {/* <p className=' md:text-base text-sm text-gray-600 py-5 font-normal'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </p> */}

                        <div className=' w-full grid md:grid-cols-2 gap-4 pt-5'>
                            <div className='p-8  bg-white rounded-md text-black hover:bg-custom-darkGreen hover:text-white cursor-pointer transition-all duration-300'>
                                <h2 className='md:text-base text-sm font-semibold'>Property Management Cleaning London</h2>
                                <p className='md:text-base text-sm font-normal'>People who take care of buildings (Property Managers) have to make sure the buildings are clean and in good
                                    shape. This helps keep the people living there safe and happy with the quality of the property.</p>
                            </div>
                            <div className='p-8  bg-white rounded-md text-black hover:bg-custom-darkGreen hover:text-white cursor-pointer transition-all duration-300'>
                                <h2 className='md:text-base text-sm font-semibold'>Daily Cleaning London</h2>
                                <p className='md:text-base text-sm font-normal'>If you want a cleaning service that will make your office a happier, healthier, and safer place, you're in the
                                    right spot!</p>
                            </div>
                            <div className='p-8  bg-white rounded-md text-black hover:bg-custom-darkGreen hover:text-white cursor-pointer transition-all duration-300'>
                                <h2 className='md:text-base text-sm font-semibold'>Banking and Finance Cleaning London</h2>
                                <p className='md:text-base text-sm font-normal'>We offer different cleaning services for people in finance to keep your customers' money safe. We also make sure
                                    that banks and financial businesses are clean and healthy places for people to work.</p>
                            </div>
                            <div className='p-8  bg-white rounded-md text-black hover:bg-custom-darkGreen hover:text-white cursor-pointer transition-all duration-300'>
                                <h2 className='md:text-base text-sm font-semibold'>Professional Practices Cleaning London</h2>
                                <p className='md:text-base text-sm font-normal'>If you're a lawyer, architect, accountant, ad agent, or financial advisor, we're the right cleaning company for you.
                                    We'll keep your office clean and help you reach your goals, going above and beyond the usual standards in your
                                    industry.</p>
                            </div>
                        </div>
                    </div>
                    <div className='w-full h-full  md:block hidden'>
                        <div className=' w-full h-full flex justify-center items-center relative'>
                            <img src="/about3.png" alt="" className='h-[500px] object-cover' />
                        </div>
                    </div>
                </div>
            </section>
            <section className=" md:pt-0 pb-14 flex items-center bg-custom-light md:min-h-[calc(100vh-7rem)]  min-h-[calc(100vh-5rem)] w-full  ">
                <div className='  px-2 md:px-0 h-full max-w-7xl mx-auto '>
                    <h2 className='md:text-[40px] text-3xl font-semibold text-center text-custom-black'>Meet our Team</h2>
                    <div className='w-full grid md:grid-cols-3 gap-4 mt-4'>
                        <div className=' space-y-2'>
                            <div className='w-full'>
                                <img src="/team.png" alt="" className='w-full h-[400px] object-cover' />
                            </div>
                            <p className='font-bold md:text-base text-sm text-center text-custom-black'>Alinafe - ( CMO )</p>
                            {/* <p className='text-gray-800 md:text-base text-sm text-center font-normal'>Lorem ipsum dolor sit amet consectetur. Lorem a facilisis sagittis sed proin volutpat amet egestas.</p> */}
                        </div>
                        <div className=' space-y-2'>
                            <div className='w-full'>
                                <img src="/team-1.jpg" alt="" className='w-full h-[400px] object-cover' />
                            </div>
                            <p className='font-bold md:text-base text-sm text-center text-custom-black'>Carlos - ( CEO )</p>
                            {/* <p className='text-gray-800 md:text-base text-sm text-center font-normal'>Lorem ipsum dolor sit amet consectetur. Lorem a facilisis sagittis sed proin volutpat amet egestas.</p> */}
                        </div>
                        <div className=' space-y-2'>
                            <div className='w-full'>
                                <img src="/team-2.jpg" alt="" className='w-full h-[400px] object-cover' />
                            </div>
                            <p className='font-bold md:text-base text-sm text-center text-custom-black'>Esilda - ( COO )</p>
                            {/* <p className='text-gray-800 md:text-base text-sm text-center font-normal'>Lorem ipsum dolor sit amet consectetur. Lorem a facilisis sagittis sed proin volutpat amet egestas.</p> */}
                        </div>
                    </div>
                </div>

            </section>
        </div>
    )
}

export default About