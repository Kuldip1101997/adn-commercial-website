import { cityContext } from '@/pages/_app'
import React, { useContext } from 'react'
import GetInTouch from '@/components/GetInTouch';
import { Cities } from "@/components/Cities";
import axios from "axios";
import { Api, ConstantsUrl } from "@/services/service";

function index(props) {
    const [commonCity, setCommonCity] = useContext(cityContext)
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/commercial-cleaning-services-bg.jpeg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Commercial cleaning services In {commonCity}</p>
                    </div>
                </div>
            </section>

            <section className='bg-white max-w-7xl mx-auto w-full flex flex-col justify-center items-center py-10 md:px-0 px-5'>
                <p className='text-custom-black  md:text-[38px] text-2xl font-medium md:leading-[40px]'>Many years in the cleaning industry.</p>
                <p className='text-custom-black md:text-[21px] text-base font-normal pt-5 text-center w-full'>At ADN Commercial Cleaning Service, we are specialists in giving top-quality cleaning services to many different businesses. With our deep knowledge and experience in the industry, we are the perfect choice for all your cleaning needs. When you choose us as your cleaning contractor, we promise personalized solutions to meet all your unique needs.</p>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Commercial Cleaning with ADN Commercial Cleaning Service</p>
                        <p className='text-white text-base	font-normal md:pt-10 pt-5'>Our commercial cleaning services cover a range of different sectors, including the following:</p>
                        <ul className=''>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Charities & Public Bodies
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Educational Buildings
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Embassies
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Financial Services
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Hotels & Transport
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Law Firms
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Leisure & Health Sector
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                CMedia, TV & Recording Studios
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Property Management Companies
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Restaurants
                            </li>
                            {/* <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Retail & Fashion
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Theatres & Cinema
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Venues & Galleries
                            </li> */}
                        </ul>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/commercial-cleaning-services-img.jpeg' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/commercial-cleaning-services-img1.jpg' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>Why Pick Our Commercial Cleaning Services?</p>
                        <p className='text-custom-black text-base font-normal pt-5'>We always put our clients' happiness first and work really hard on every project to make sure we do exactly what they want.</p>
                        <p className='text-custom-black text-base font-normal pt-5'>At ADN Commercial Cleaning, we try to provide a wide range of cleaning services for lots of different industries. We want to take care of everything for our customers: from regular cleaning to special infection control, from deep cleaning commercial kitchens to gardening.</p>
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

export default index

export async function getServerSideProps() {
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    return {
        props: {
            locations,
        }
    };
}