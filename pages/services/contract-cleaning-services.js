import React, { useContext } from 'react'
import { cityContext } from '../_app'
import GetInTouch from '@/components/GetInTouch'
import { Cities } from '@/components/Cities'
import axios from "axios";
import { Api, ConstantsUrl } from "@/services/service";

function ContractCleaningServices(props) {
    const [commonCity, setCommonCity] = useContext(cityContext)
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/contract-cleaning-bg.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Contract Cleaning Services In {commonCity}</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Specialist Contract Cleaning Company</p>
                        <p className='text-white text-base	font-normal md:pt-10 pt-5'>At ADN Commercial Cleaning, we are a leading company providing cleaning services to various businesses. Known for creating tailored and eco-friendly cleaning plans, we take pride in offering a responsive and personalized service tailored to our clients' specific needs. We have worked with a wide range of sectors, from large public spaces to industrial facilities, hotels, and film sets. Our focus is on delivering high standards in office and commercial cleaning services.
                            As a highly flexible cleaning company, we offer customized services to meet the unique requirements of each client. Our specialized cleaning services include window cleaning, carpet cleaning, upholstery cleaning, washroom services, and janitorial supplies. We also handle demanding tasks such as kitchen deep cleans, industrial deep cleans, and builder’s cleans. Our one-off cleaning service is available without an ongoing commitment. Simply contact us when you need specific cleaning jobs done at your convenience—no monthly fees or obligations, just call us when you need our services.
                        </p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/contract-cleaning-img.jpg' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/contract-cleaning-img1.jpg' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>Contract Cleaning with ADN commercial cleaning</p>
                        <p className='text-custom-black text-base font-normal md:pt-10 pt-5'>At ADN Commercial Cleaning, we are top-notch cleaners offering great services across the UK. Our cleaning plans are made to fit your schedule, and our hands-on management makes sure we meet your changing needs.</p>
                        <p className='text-custom-black text-base font-normal pt-5'>We know your business place shows your company's image. Our office cleaning services promise really clean spaces that match your company's image. With our professional cleaning, you can relax, no matter what you need.</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Why Pick Our Cleaning Services?</p>
                        <p className='text-white text-base	font-normal md:pt-10 pt-5'>At ADN Commercial Cleaning, we are a top company that provides cleaning services all over the country. We have a well-trained team of cleaners who are paid fairly. We believe in keeping our staff, and we know a lot about the best ways to clean in different industries.</p>
                        <p className='text-white text-base	font-normal md:pt-10 pt-5'>As a leading cleaning company, we are strict about making sure our cleaning is top-notch and follows safety rules. We also know it's important to use eco-friendly solutions to help the planet and keep your company looking good.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/contract-cleaning-img2.jpg' />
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

export default ContractCleaningServices

export async function getServerSideProps() {
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    return {
        props: {
            locations,
        }
    };
}