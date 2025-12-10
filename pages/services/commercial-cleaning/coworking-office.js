import React, { useContext } from 'react'
import GetInTouch from '@/components/GetInTouch';
import { cityContext } from '@/pages/_app';
import { Cities } from '@/components/Cities';
import axios from "axios";
import { Api, ConstantsUrl } from "@/services/service";

function CoworkingOffice(props) {
    const [commonCity, setCommonCity] = useContext(cityContext)
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/coworking-office-bg.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Coworking Office Cleaning In {commonCity}</p>
                    </div>
                </div>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Paying close attention to little things.</p>
                        <p className='text-white text-base	font-normal md:pt-10 pt-5'>We know how important it is to keep things clean and neat for your business. We've been doing cleaning for coworking spaces for a long time, serving different types of businesses.</p>
                        <p className='text-white text-base	font-normal pt-5'>We understand that coworking spaces are a mix of offices and places where people hang out. Our cleaning staff, who meet customers, not only represent our company but also yours.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/coworking-office-img.jpg' />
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

export default CoworkingOffice

export async function getServerSideProps() {
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    return {
        props: {
            locations,
        }
    };
}