import React, { useContext } from 'react'
import axios from "axios";
import { Api, ConstantsUrl } from "@/services/service";
import { cityContext } from '@/pages/_app';
import GetInTouch from '@/components/GetInTouch';
import { Cities } from '@/components/Cities';

function SchoolCleaning(props) {
    const [commonCity, setCommonCity] = useContext(cityContext)
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/school-cleaning-bg.webp")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">School Cleaning Services In {commonCity}</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Top Cleaning Services for Nurseries, Schools, and Colleges</p>
                        <p className='text-white text-base	font-normal md:pt-10 pt-5'>If you need really good cleaning for your school, ADN Commercial Cleaning is the right choice. We are a company that knows a lot about cleaning for schools.</p>
                        <p className='text-white text-base	font-normal pt-5'>Whether you need a really good clean for a nursery, school, college, or university, we can do it. We don't just clean classrooms; we also know how to clean offices for teachers. We're happy to create a cleaning plan that fits exactly what your school needs with our trustworthy school cleaning services.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/school-cleaning-img.jpg' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/school-cleaning-img1.jpg' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>{`The Education Sector’s Choice`}</p>
                        <p className='text-custom-black text-base font-normal pt-5'>Our cleaning company for schools is a good pick for dependable cleaning. Our team works really hard to make sure we always do better than what you expect.</p>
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

export default SchoolCleaning

export async function getServerSideProps() {
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    return {
        props: {
            locations,
        }
    };
}