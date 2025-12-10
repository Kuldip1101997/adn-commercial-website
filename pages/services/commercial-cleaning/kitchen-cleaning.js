import { Cities } from '@/components/Cities'
import GetInTouch from '@/components/GetInTouch'
import { cityContext } from '@/pages/_app'
import React, { useContext } from 'react'
import axios from "axios";
import { Api, ConstantsUrl } from "@/services/service";

function KitchenCleaning(props) {
    const [commonCity, setCommonCity] = useContext(cityContext)
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/kitchen-cleaning-bg.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Commercial Kitchen Cleaning Services In {commonCity}</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Experts in Cleaning Commercial Kitchens</p>
                        <p className='text-white text-base	font-normal pt-5'>At ADN Commercial Cleaning, we are happy to offer thorough cleaning services for restaurants and commercial kitchens.</p>
                        <p className='text-white text-base	font-normal pt-5'>We know that the hospitality sector is busy and hygiene is really important. It can be hard to keep your restaurant and kitchen clean while also giving your customers a great experience. That's where we come in.</p>
                        <p className='text-white text-base	font-normal pt-5'>We do professional cleaning for restaurants, making a clean and friendly place for your customers. We also offer cleaning for commercial kitchens, so your chef and catering team can focus on their work without worrying about deep cleaning. If you need good cleaning for your restaurant and kitchen, you've come to the right place!</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/kitchen-cleaning-img.jpg' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/kitchen-cleaning-img1.jpg' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>{`The Restaurateur’s Choice for Professional Kitchen Cleaning`}</p>
                        <p className='text-custom-black text-base font-normal pt-5'>We work really hard to clean restaurants and commercial kitchens really well. We make sure to clean in a way that fits what each client needs.</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Restaurant Cleaning Services with Attention to Detail</p>
                        <p className='text-white text-base	font-normal pt-5'>At ADN Commercial Cleaning, we clean kitchens for some of the UK's top restaurants and eateries. We pay a lot of attention to details, making sure things are clean and hygienic.</p>
                        <p className='text-white text-base	font-normal pt-5'>Our kitchen cleaning team is trained in food hygiene, health & safety, and COSHH. They do their work carefully and with dedication.</p>
                        <p className='text-white text-base	font-normal pt-5'>We clean both the front of the restaurant and deep clean the commercial kitchen for many important clients. Whatever kind of cleaning you need for your restaurant, we can help. If you have questions about kitchen cleaning, you can contact our expert team.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/kitchen-cleaning-img.jpg' />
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

export default KitchenCleaning

export async function getServerSideProps() {
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    return {
        props: {
            locations,
        }
    };
}