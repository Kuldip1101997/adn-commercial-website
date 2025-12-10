import React, { useContext } from 'react'
import { Cities } from "@/components/Cities";
import { cityContext } from '../_app';
import axios from "axios";
import { Api, ConstantsUrl } from "@/services/service";
import GetInTouch from '@/components/GetInTouch';

function officeCleaningServices(props) {
    const [commonCity, setCommonCity] = useContext(cityContext)
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/office-cleaning-services-bg.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Office cleaning service In {commonCity}</p>
                    </div>
                </div>
            </section>

            <section className='bg-white max-w-7xl mx-auto w-full flex flex-col justify-center items-center py-10 md:px-0 px-5'>
                <p className='text-custom-black md:text-[21px] text-base font-normal text-center w-full'>ADN Commercial Cleaning is a top-notch company that specializes in keeping offices clean. We offer various services like daily office cleaning, commercial cleaning, carpet cleaning, deep cleaning, window cleaning, Covid deep-cleaning, and more. Our goal is to provide you with a super clean and healthy workspace.</p>
                <p className='text-custom-black md:text-[21px] text-base font-normal pt-5 text-center w-full'>We make sure to customize our cleaning services based on what your business needs. No matter how big or small your office is, we've got thorough and reliable solutions. This way, your team can always work in a spotless and hygienic environment.</p>
                <p className='text-custom-black md:text-[21px] text-base font-normal pt-5 text-center w-full'>Keeping offices clean is super important, especially now when we need to maintain social distancing and have extra cleaning measures. With our services, you and your team can focus on your tasks without worrying about the cleanliness of your surroundings.</p>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-center md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Our cleaning services are done by experts who you can trust and depend on.</p>
                        <p className='text-white text-base	font-normal md:pt-10 pt-5'>The comments we received from people who used our office cleaning services show that we work really hard and keep high standards.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/office-cleaning-services-img.webp' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/office-cleaning-services-img1.webp' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-center md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>We make sure our cleaners are carefully checked, so you can feel calm and not worry.</p>
                        <p className='text-custom-black text-base font-normal md:pt-10 pt-5'>We are the best office cleaning contractors in {commonCity} and across the UK. Our clients include top legal firms, important financial institutions, media companies, and growing businesses in every field. No matter what business you're in, we are really excited about getting great results so you can give your customers the best service.</p>
                        <p className='text-custom-black text-base font-normal pt-5'>Our carefully checked staff make sure every office cleaning job is done really well, with care and enthusiasm. No matter how big the job is, our amazing cleaning teams will go through it step by step, getting great results in the end.</p>
                        <p className='text-custom-black text-base font-normal pt-5'>Our supervisors, who are always ready and eager, will make sure your office is not just clean but also organized and neat. When you use our office cleaning services, you don't have to worry about the condition or orderliness of your office.</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-center md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>An office cleaning company that people suggest and think is good.</p>
                        <p className='text-white text-base	font-normal md:pt-10 pt-5'>We really care about making sure you're completely happy. We'll do everything we can to make sure your office is super clean and gives the right impression to clients, employees, and visitors. If you pick ADN Commercial Cleaning, you're choosing quality. You can talk to our main office or any of our regional offices for more info.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/office-cleaning-services-img2.jpg' />
                    </div>
                </div>
            </section>

            <section>
                <GetInTouch />
            </section>

            <section>
                <Cities props={props} />
            </section>
        </div>
    )
}

export default officeCleaningServices

export async function getServerSideProps() {
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    return {
        props: {
            locations,
        }
    };
}