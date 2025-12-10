import React from 'react'
import GetInTouch from '@/components/GetInTouch'

function LawFirms() {
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/law-firms-bg.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Office Cleaning for Legal Practices</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Cleaning Services for Law Firms with Special Skills</p>
                        <p className='text-white text-base	font-normal pt-5'>At ADN Commercial Cleaning, we're happy to offer special cleaning services for law firms. As a trusted cleaning company that keeps things confidential, we have lots of experience cleaning and maintaining spaces for legal clients. It's really important for law firms to seem trustworthy and professional, especially when making first impressions. Our secure cleaning services make sure your offices always look sharp. If you need a dependable cleaning company, we're here for you.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/law-firms-img.webp' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/law-firms-img1.webp' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>Lawyers' Favorite Safe Cleaning Services</p>
                        <p className='text-custom-black text-base font-normal pt-5'>After working for more than 10 years with big companies in both cleaning and security, I'm happy to say that I see the benefits of working with a smaller company like ADN Commercial Cleaning. Smaller companies have shorter lines of communication and a strong commitment to serving clients, which is important to me.</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Trusted Secure Cleaning Services</p>
                        <p className='text-white text-base	font-normal pt-5'>As a secret cleaning company, we get that law firms have private stuff going on. We know how to handle important papers and case files carefully. Security and keeping things private are super important for our legal clients. Our cleaners are checked thoroughly to keep your sensitive info safe. When you go for our legal practice cleaning services from ADN Commercial Cleaning, you can relax knowing you picked a trusted cleaning company.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/law-firms-img.webp' />
                    </div>
                </div>
            </section>

            <section>
                <GetInTouch />
            </section>
        </div>
    )
}

export default LawFirms