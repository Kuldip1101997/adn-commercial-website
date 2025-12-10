import React from 'react'
import GetInTouch from '@/components/GetInTouch';

function CovidCleaning(props) {
    return (
        <div className='bg-white w-full'>
            <section className="md:h-screen h-80 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/covid-bg.jpg")`,
                backgroundSize: '100% 100%'
            }}>
                <div className="md:h-screen h-80 w-full flex justify-center items-center bg-[#00000080]">
                    <div className='max-w-7xl mx-auto w-full flex justify-center items-center'>
                        <p className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Cleaning for Coronavirus - What We're Doing About Covid-19</p>
                    </div>
                </div>
            </section>


            <section className='bg-white max-w-7xl mx-auto w-full flex flex-col justify-center items-center py-10 md:px-0 px-5'>
                <p className='text-custom-black md:text-[21px] text-base font-normal pt-5 text-center w-full'>Because of the new Coronavirus, we've learned how important it is to clean often and really well to stop it from spreading. As the world goes back to normal and offices open again, getting Covid cleaning services might be really important.</p>
            </section>

            <section className='bg-custom-green  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='flex flex-col justify-center items-start md:px-10 px-5 md:py-0 py-5'>
                        <p className='text-white md:text-[38px] text-2xl font-medium md:leading-[40px]'>Cleaning in the 'new normal times.</p>
                        <p className='text-white text-base	font-normal md:pt-10 pt-5'>We added new cleaning products that fight against viruses to our daily cleaning routine. This is to keep our clients and our Covid-19 cleaning staff in London as safe as possible. We did this without giving up on our main value of being environmentally friendly.</p>
                    </div>
                    <div>
                        <img className='h-full w-full' src='/covid-img.webp' />
                    </div>
                </div>
            </section>

            <section className='bg-white  w-full flex flex-col justify-center items-center'>
                <div className='w-full grid md:grid-cols-2 grid-cols-1'>
                    <div className='md:order-1 order-2'>
                        <img className='h-full w-full' src='/covid-img1.jpg' />
                    </div>
                    <div className='md:order-2 order-1  flex flex-col justify-center items-start md:px-10 px-5 md:py-10 py-5'>
                        <p className='text-custom-black md:text-[38px] text-2xl font-medium md:leading-[40px]'>Protective Gear and Hand Sanitizer</p>
                        <p className='text-custom-black text-base font-normal pt-5'>We looked at what's available and can provide the best things following World Health Organization (WHO) rules to keep everyone safe. This includes:</p>
                        <ul className=''>
                            <li className={"list-disc list-inside md:text-base text-sm text-custom-black font-normal m-0 pl-5 mb-1"}>
                                Masks and gloves
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-custom-black font-normal m-0 pl-5 mb-1"}>
                                Hand wipes
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-custom-black font-normal m-0 pl-5 mb-1"}>
                                Hand sanitizer with alcohol
                            </li>
                            <li className={"list-disc list-inside md:text-base text-sm text-custom-black font-normal m-0 pl-5 mb-1"}>
                                Dispensers that you can use without touching and ones you press with your foot
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section>
                <GetInTouch />
            </section>


        </div>
    )
}

export default CovidCleaning