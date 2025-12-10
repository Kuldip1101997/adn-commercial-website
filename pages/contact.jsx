import { Api } from '@/services/service';
import { validateEmailAddress, validateMobileNumber } from '@/services/validator';
import { useRouter } from 'next/router';
import React, { useState } from 'react'
import Head from "next/head";

const Contact = (props) => {
    const [isEmpty, setIsEmpty] = useState(false);
    const [userDetail, setUserDetail] = useState({
        firstName: "",
        number: "",
        email: "",
        describeYourIssue: "",
    });
    const router = useRouter();

    const checkIsEmpty = () => {
        console.log(userDetail.firstName,
            userDetail.number,
            userDetail.email,
            userDetail.describeYourIssue)
        if (
            !(
                userDetail.firstName &&
                userDetail.number &&
                userDetail.email &&
                userDetail.describeYourIssue
            )
        ) {
            setIsEmpty(true);
            return true
        } else {
            setIsEmpty(false);
            return false
        }
    };

    const submit = (e) => {
        checkIsEmpty();
        e.preventDefault();
        console.log(checkIsEmpty())
        if (checkIsEmpty()) {
            return
        }
        if (!(validateMobileNumber(userDetail.number, props.toaster) && (validateEmailAddress(userDetail.email, props.toaster)))) {
            return
        }
        const data = {
            name: userDetail.firstName,
            email: userDetail.email,
            phone: userDetail.number,
            description: userDetail.describeYourIssue,
            userType: "COMMERCIAL"
        };
        props.loader(true)
        Api("post", "getInTouch", data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setUserDetail({
                        firstName: "",
                        email: "",
                        number: "",
                        describeYourIssue: "",
                        userType: "COMMERCIAL"
                    });
                    props.toaster({
                        type: "success",
                        message: "succesfully saved",
                    });
                } else {
                    console.log(res?.data?.message);
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );

        props.toaster({
            type: "success",
            message: "succesfully saved",
        });


    };


    return (
        <div>
            <Head>
                <title>Reach Out to The Clean Space: Contact Us for Exceptional Cleaning Services</title>
                <meta
                    name='description'
                    content='Experience exceptional cleaning services with The Clean Space. Contact us today to receive great value for your money and our unwavering commitment to excellence.'
                />
                <link
                    rel="canonical"
                    href={`${process.env.NEXT_PUBLIC_STRIPE_API_PORT}/contact`}
                    key="canonical"
                />
            </Head>
            <section className="md:min-h-screen h-96 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/Background.png")`,
                backgroundSize: '100% 100%'
            }}>
                <div className=" px-2 md:px-0 md:max-w-7xl mx-auto w-full flex flex-col justify-center items-center md:items-start text-white text-center md:text-left">
                    <h1 className='text-3xl md:text-[40px] font-bold'>Contact us</h1>
                    <p className='md:text-base text-sm font-normal pt-5'>The Clean Space always gives great cleaning services. We make sure you get good value for your money, and we're very committed to doing our best.</p>
                </div>
            </section>
            <section className='w-full'>
                <div className='max-w-7xl mx-auto md:grid grid-cols-2 py-10 md:py-20'>
                    <div className='w-full bg-custom-darkGreen flex flex-col space-y-10 items-center justify-center px-2 py-10 md:p-0'>
                        <h2 className='text-white font-bold text-3xl md:text-[40px]'>CONTACT US</h2>
                        <div className='max-w-full md:max-w-[500px] grid grid-cols-2 gap-8 md:gap-12'>
                            <div className='rounded-md overflow-hidden col-span-1'>
                                <input placeholder=' Name' type="text" className='bg-white  rounded-md w-full border-0 outline-none p-2 md:p-4 bg-transparent'
                                    value={userDetail.firstName}
                                    onChange={(e) => setUserDetail({ ...userDetail, firstName: e.target.value })} />
                                {isEmpty && userDetail.firstName === "" && (
                                    <p className="text-red-700 mt-1">Name is required</p>
                                )}
                            </div>
                            <div className=' rounded-md overflow-hidden col-span-1'>
                                <input placeholder='Phone Number' type="number" className='bg-white rounded-md w-full  border-0 outline-none p-2 md:p-4 bg-transparent'
                                    value={userDetail.number}
                                    onChange={(e) => setUserDetail({ ...userDetail, number: e.target.value })} />
                                {isEmpty && userDetail.number === "" && (
                                    <p className="text-red-700 mt-1">Phone Number is required</p>
                                )}
                            </div>
                            <div className='rounded-md overflow-hidden col-span-2'>
                                <input placeholder='Email' type="text" className='bg-white rounded-md  w-full border-0 outline-none p-2 md:p-4 bg-transparent'
                                    value={userDetail.email}
                                    onChange={(e) => setUserDetail({ ...userDetail, email: e.target.value })} />
                                {isEmpty && userDetail.email === "" && (
                                    <p className="text-red-700 mt-1">Email is required</p>
                                )}
                            </div>
                            <div className=' rounded-md overflow-hidden col-span-2'>
                                <textarea placeholder='Message' type="text" rows={4} className='bg-white  rounded-md w-full border-0 outline-none p-2 md:p-4 bg-transparent'
                                    value={userDetail.describeYourIssue}
                                    onChange={(e) => setUserDetail({ ...userDetail, describeYourIssue: e.target.value })} />
                                {isEmpty && userDetail.describeYourIssue === "" && (
                                    <p className="text-red-700 mt-1">Message is required</p>
                                )}
                            </div>
                            <div className=''>
                                <button className='py-2 px-6 bg-white text-custom-darkGreen' onClick={submit}>SUBMIT</button>
                            </div>
                        </div>
                    </div>
                    <div className=' '>
                        <img src="/contact.png" alt="" className='w-full h-[700px] object-fill hidden md:block ' />
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Contact