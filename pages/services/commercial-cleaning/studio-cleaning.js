import { Cities } from '@/components/Cities'
import GetInTouch from '@/components/GetInTouch'
import { cityContext } from '@/pages/_app'
import React, { useContext } from 'react'
import axios from "axios";
import { Api, ConstantsUrl } from "@/services/service";

function StudioCleaning(props) {
    const [commonCity, setCommonCity] = useContext(cityContext)
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/studio-cleaning-bg.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Studio Cleaning Services In {commonCity}</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Top-notch Cleaning for Media and Studios</p>
                        <p className='text-white text-base	font-normal pt-5'>At ADN Commercial Cleaning, we are happy to provide expert cleaning services for TV, recording studios, and film sets in the media sector. We customize our approach for each project, promising reliable results. Our studio cleaning services are flexible and work well for film, TV, or music productions, ensuring high-quality cleaning solutions.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/studio-cleaning-img.jpg' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/studio-cleaning-img1.jpg' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>The Favorite Cleaning Service for Studios in the Media Sector</p>
                        <p className='text-custom-black text-base font-normal pt-5'>We help many different clients in the media business. We clean everything from recording studios to film and TV locations. One client said, 'Since working with ADN Commercial Cleaning, the cleaning in the building has gotten much better. We have meetings every month to keep things in check, and if there are any problems, they are fixed right away, and the team is always polite and professional.</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Cleaning Services for Film and TV Locations</p>
                        <p className='text-white text-base	font-normal pt-5'>During the pandemic, the UK TV industry produced guidance for managing the risk of COVID-19 in programme production. With stringent hygiene standards in place, ADN Commercial Cleaning can be relied on to provide professional TV and film set cleaning services in line with government and the British film association guidelines:</p>
                        <p className='text-white text-base	font-normal pt-5'>When carrying out our studio cleaning services, we take extra measures to regularly clean and disinfect all working, waiting, and communal areas such as offices, dressing rooms, eating areas, toilets/washrooms, and queueing areas throughout the day.</p>
                        <p className='text-white text-base	font-normal pt-5'>Our studio cleaning services are undertaken in line with UK Government guidance and supervised by staff with appropriate COVID-19 awareness training.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/studio-cleaning-img2.jpeg' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/studio-cleaning-img1.jpg' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>Flexible Film Set Cleaning Services</p>
                        <p className='text-custom-black text-base font-normal pt-5'>ADN Commercial Cleaning has been cleaning studios for many years and has worked with many media clients. We do various services like cleaning film and TV locations, recording studios, and production/editing places.</p>
                        <p className='text-custom-black text-base font-normal pt-5'>We know the media industry can be busy and things can change quickly. So, we are flexible and can adapt to different schedules.</p>
                        <p className='text-custom-black text-base font-normal pt-5'>We also clean special places for films that need extra care. We have a good history of working with important clients and meeting their needs. Whether it's cleaning recording studios or film locations, we are the right choice.</p>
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

export default StudioCleaning

export async function getServerSideProps() {
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    return {
        props: {
            locations,
        }
    };
}