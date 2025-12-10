import { cityContext } from '@/pages/_app'
import React, { useContext } from 'react'
import GetInTouch from '@/components/GetInTouch';
import { Cities } from "@/components/Cities";
import axios from "axios";
import { Api, ConstantsUrl } from "@/services/service";

function CharityCleaning(props) {
    const [commonCity, setCommonCity] = useContext(cityContext)
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/charity-cleaning-bg.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Charity cleaning service In {commonCity}</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Professional Cleaning for Charities</p>
                        <p className='text-white text-base	font-normal md:pt-10 pt-5'>Need cleaning for charities or public places? ADN Commercial Cleaning is happy to help with lots of experience.</p>
                        <p className='text-white text-base	font-normal pt-5'>We're flexible and adjust our services to fit what each client needs. Whether it's deep cleaning busy public areas or regular cleaning, we aim to do even better than you expect. Our super professional team also does trustworthy office cleaning to keep your building looking smart and professional all the time</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/charity-cleaning-img.webp' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/charity-cleaning-img1.jpg' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>Affordable Cleaning for Public Places and Charities</p>
                        <p className='text-custom-black text-base font-normal pt-5'>Just like any business place, public organizations need really good attention to detail and quality service. For charity cleaning, it's important to get good service for a good price. We can adjust our cleaning services for charities to fit what our clients need, giving them a personalized and excellent service.</p>
                        <p className='text-custom-black text-base font-normal pt-5'>Our cleaning contracts with well-known charities and public organizations show that people trust us. We clean for the NHS, famous charities, and some royal colleges.</p>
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

export default CharityCleaning

export async function getServerSideProps() {
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    return {
        props: {
            locations,
        }
    };
}