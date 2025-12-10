import { Cities } from '@/components/Cities'
import GetInTouch from '@/components/GetInTouch'
import { cityContext } from '@/pages/_app'
import React, { useContext } from 'react'
import axios from "axios";
import { Api, ConstantsUrl } from "@/services/service";

function PropertyCleaning(props) {
    const [commonCity, setCommonCity] = useContext(cityContext)
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/property-cleaning-bg.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Property Cleaning Services In {commonCity}</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Professional Property Cleaning Services for Property Management Companies</p>
                        <p className='text-white text-base	font-normal pt-5'>At ADN Commercial Cleaning, we are happy to clean different properties for property managers.</p>
                        <p className='text-white text-base	font-normal pt-5'>We can clean places like:</p>
                        <ul className=''>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Homes for people who need help
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Buildings with apartments
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Places where students live
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Homes for older people
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-white font-normal m-0 pl-5 mb-1"}>
                                Places where people get help living
                            </li>
                        </ul>
                        <p className='text-white text-base	font-normal pt-5'>If you are a manager and need a good cleaning company, our team is ready to help you.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/property-cleaning-img.jpg' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/property-cleaning-img1.jpg' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>The Best Cleaning Service for Property Managers</p>
                        <p className='text-custom-black text-base font-normal pt-5'>Don’t just take our word for it - here's what our clients have to say about our good property cleaning services:</p>
                        <p className='text-custom-black text-base font-normal pt-5'>'The property manager says I have no complaints since ADN Commercial Cleaning took over the contract. They quickly respond to any request, always in a professional way.'</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>All-Around Cleaning and Maintenance for Properties</p>
                        <p className='text-white text-base	font-normal pt-5'>We help property management companies keep high-profile places in London clean. From Docklands to Knightsbridge, we work on quality cleaning services for important buildings.
                            When we're there, we can keep an eye on things and tell the property manager about the condition every week for free. This means your property is safe with us, and our cleaning services are excellent.
                        </p>
                        <p className='text-white text-base	font-normal pt-5'>For commercial property cleaning, we do everything – cleaning, jet washing, removing graffiti, and changing light bulbs. We also have a handyman service, so property managers can trust us to do small tasks quickly and well. This way, your tenants will be happy with little trouble.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/property-cleaning-img.jpg' />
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

export default PropertyCleaning

export async function getServerSideProps() {
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    return {
        props: {
            locations,
        }
    };
}