import { Cities } from '@/components/Cities'
import GetInTouch from '@/components/GetInTouch'
import { cityContext } from '@/pages/_app'
import React, { useContext } from 'react'
import axios from "axios";
import { Api, ConstantsUrl } from "@/services/service";

function FinancialCleaning(props) {
    const [commonCity, setCommonCity] = useContext(cityContext)
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/financial-cleaning-bg.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Bank Cleaning Services In {commonCity}</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Special Cleaning Company for Banks</p>
                        <p className='text-white text-base	font-normal pt-5'>Here at ADN Commercial Cleaning, we are happy to offer cleaning services for banks. As a reliable cleaning company, we have a lot of experience in doing careful cleaning and maintenance for banks and offices in the finance sector.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/financial-cleaning-img.webp' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/financial-cleaning-img1.jpg' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>Cleaning for Banks - Chosen by the Finance Industry</p>
                        <p className='text-custom-black text-base font-normal pt-5'>If you need special cleaning services for banks, we're here to help. People find the extra help from ADN commercial cleaning very useful.</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Private Cleaning for Banks</p>
                        <p className='text-white text-base	font-normal pt-5'>Having a company from outside come into your building might seem a bit scary. But, we really care about keeping things safe and private. This helps our clients in the finance sector feel sure and relaxed. We make sure to check our workers very carefully, so our clients feel confident about who's in their building.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/financial-cleaning-img.webp' />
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

export default FinancialCleaning

export async function getServerSideProps() {
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    return {
        props: {
            locations,
        }
    };
}