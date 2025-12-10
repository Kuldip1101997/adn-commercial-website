import React from 'react'
import { useRouter } from "next/router";

function GetInTouch() {
    const router = useRouter();
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/office-cleaning-services-img3.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex flex-col justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold">Get in Touch</p>
                        <button className="text-white text-center text-lg font-bold bg-custom-darkGreen h-12 w-40 rounded-3xl mt-10" onClick={() => router.push('/contact')}>Contact Us</button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default GetInTouch