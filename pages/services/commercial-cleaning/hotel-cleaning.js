import { cityContext } from '@/pages/_app'
import React, { useContext } from 'react'
import { Cities } from '@/components/Cities'
import GetInTouch from '@/components/GetInTouch'
import axios from "axios";
import { Api, ConstantsUrl } from "@/services/service";

function HotelCleaning(props) {
    const [commonCity, setCommonCity] = useContext(cityContext)
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/hotel-cleaning-bg.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Professional Hotel Cleaning Services In {commonCity}</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>The Choice for Hotels</p>
                        <p className='text-white text-base	font-normal pt-5'>ADN Commercial Cleaning can provide the careful attention to detail we need, which is very important for our business.</p>
                        <p className='text-white text-base	font-normal pt-5'>
                            We know how important it is for your hotel to be clean and tidy. We have a lot of experience in cleaning hotel rooms professionally. Cleanliness in hotels is super important, especially now. To keep hotel guests safe, you need a cleaning company you can trust. Our hotel cleaning services use the newest tools and techniques to make sure your rooms are clean and ready for guests.
                        </p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/hotel-cleaning-img.jpeg' />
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

export default HotelCleaning

export async function getServerSideProps() {
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    return {
        props: {
            locations,
        }
    };
}