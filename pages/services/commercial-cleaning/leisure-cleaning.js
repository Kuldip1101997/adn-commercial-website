import { Cities } from '@/components/Cities'
import GetInTouch from '@/components/GetInTouch'
import { cityContext } from '@/pages/_app'
import React, { useContext } from 'react'
import axios from "axios";
import { Api, ConstantsUrl } from "@/services/service";

function LeisureCleaning(props) {
    const [commonCity, setCommonCity] = useContext(cityContext)
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/leisure-cleaning-bg.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Leisure Cleaning Services In {commonCity}</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Good Cleaning Services for Health and Leisure Centers</p>
                        <p className='text-white text-base	font-normal pt-5'>At ADN Commercial Cleaning, we love making sure our clients get great cleaning services for leisure and healthcare. Whether it's for leisure or healthcare places, we make sure the buildings are clean and safe for your workers, guests, and patients.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/leisure-cleaning-img.jpg' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/leisure-cleaning-img1.jpg' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>The Favorite Cleaning Service for Leisure Places</p>
                        <p className='text-custom-black text-base font-normal pt-5'>Our clients have noticed and liked the good quality of our cleaning services for leisure centers.</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Great Cleaning for Spas and Leisure Places</p>
                        <p className='text-white text-base	font-normal pt-5'>We're happy to have top UK leisure and spa places as our clients. These companies are in the fancy market and have really high standards. We're able to meet those standards with our great cleaning services for leisure places.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/leisure-cleaning-img.jpg' />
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

export default LeisureCleaning

export async function getServerSideProps() {
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    return {
        props: {
            locations,
        }
    };
}