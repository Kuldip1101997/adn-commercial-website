import React, { useContext, useEffect, useState } from "react";
import Image from 'next/image'
import { Inter } from 'next/font/google'
// import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import CallIcon from "@mui/icons-material/Call";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import WatchLaterIcon from "@mui/icons-material/WatchLater";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader  
import { Carousel } from 'react-responsive-carousel';
import emailjs from "@emailjs/browser";
import { FaMapMarkerAlt } from "react-icons/fa";
import { Api, ConstantsUrl } from "@/services/service";
import { useRouter } from "next/router";
import axios from "axios";
import moment from "moment";
import Link from "next/link";
import { validateEmailAddress, validateMobileNumber } from "@/services/validator";
import Head from "next/head";
import { Cities } from "@/components/Cities";
import { cityContext } from "./_app";

const inter = Inter({ subsets: ['latin'] })

const Products = [
    {
        img: '/antihistamines-1.png',
        name: 'Expertise You Can Trust:',
        desc: `Choose ADN commercial cleaning because we know a lot about cleaning offices and businesses! Our team has 
        done this for a long time, and we're really good at it. You can rely on us to take care of all the special cleaning 
        your business needs.`
    },
    {
        img: '/dog-1.png',
        name: 'Efficiency with Minimal Disruption:',
        desc: `We know how important it is to keep your business going smoothly. Our cleaning services are made to work 
        well and not cause any problems for your daily work.`
    },
    {
        img: '/cleaning-1.png',
        name: 'Tailored Solutions for Your Business:',
        desc: `Every business is different, and they all need different kinds of cleaning. At ADN commercial
        cleaning, we make special plans just for your business. We can clean when you need it
        and make a cleaning plan that fits what you want.`
    },
]

const blogs = [
    {
        img: '/blog-Image.png',
        date: '08.08.2021',
        name: 'Lorem ipsum dolor sit amet consectetur.',
        desc: 'Lorem ipsum dolor sit amet consectetur. Quis aliquet nibh leo mattis. Accumsan consequat nulla vel consequat morbi scelerisque et sed.',
        ladkiImg: 'Ellipse-1.svg',
        ladkiName: 'By Jennifer Lawrence',
        ladkiNames: 'Thinker & Designer'
    },
    {
        img: '/blog-Image.png',
        date: '08.08.2021',
        name: 'Lorem ipsum dolor sit amet consectetur.',
        desc: 'Lorem ipsum dolor sit amet consectetur. Quis aliquet nibh leo mattis. Accumsan consequat nulla vel consequat morbi scelerisque et sed.',
        ladkiImg: 'Ellipse-1.svg',
        ladkiName: 'By Jennifer Lawrence',
        ladkiNames: 'Thinker & Designer'
    },
    {
        img: '/blog-Image.png',
        date: '08.08.2021',
        name: 'Lorem ipsum dolor sit amet consectetur.',
        desc: 'Lorem ipsum dolor sit amet consectetur. Quis aliquet nibh leo mattis. Accumsan consequat nulla vel consequat morbi scelerisque et sed.',
        ladkiImg: 'Ellipse-1.svg',
        ladkiName: 'By Jennifer Lawrence',
        ladkiNames: 'Thinker & Designer'
    },
    {
        img: '/blog-Image.png',
        date: '08.08.2021',
        name: 'Lorem ipsum dolor sit amet consectetur.',
        desc: 'Lorem ipsum dolor sit amet consectetur. Quis aliquet nibh leo mattis. Accumsan consequat nulla vel consequat morbi scelerisque et sed.',
        ladkiImg: 'Ellipse-1.svg',
        ladkiName: 'By Jennifer Lawrence',
        ladkiNames: 'Thinker & Designer'
    },
    {
        img: '/blog-Image.png',
        date: '08.08.2021',
        name: 'Lorem ipsum dolor sit amet consectetur.',
        desc: 'Lorem ipsum dolor sit amet consectetur. Quis aliquet nibh leo mattis. Accumsan consequat nulla vel consequat morbi scelerisque et sed.',
        ladkiImg: 'Ellipse-1.svg',
        ladkiName: 'By Jennifer Lawrence',
        ladkiNames: 'Thinker & Designer'
    },
    {
        img: '/blog-Image.png',
        date: '08.08.2021',
        name: 'Lorem ipsum dolor sit amet consectetur.',
        desc: 'Lorem ipsum dolor sit amet consectetur. Quis aliquet nibh leo mattis. Accumsan consequat nulla vel consequat morbi scelerisque et sed.',
        ladkiImg: 'Ellipse-1.svg',
        ladkiName: 'By Jennifer Lawrence',
        ladkiNames: 'Thinker & Designer'
    },
    {
        img: '/blog-Image.png',
        date: '08.08.2021',
        name: 'Lorem ipsum dolor sit amet consectetur.',
        desc: 'Lorem ipsum dolor sit amet consectetur. Quis aliquet nibh leo mattis. Accumsan consequat nulla vel consequat morbi scelerisque et sed.',
        ladkiImg: 'Ellipse-1.svg',
        ladkiName: 'By Jennifer Lawrence',
        ladkiNames: 'Thinker & Designer'
    },
    {
        img: '/blog-Image.png',
        date: '08.08.2021',
        name: 'Lorem ipsum dolor sit amet consectetur.',
        desc: 'Lorem ipsum dolor sit amet consectetur. Quis aliquet nibh leo mattis. Accumsan consequat nulla vel consequat morbi scelerisque et sed.',
        ladkiImg: 'Ellipse-1.svg',
        ladkiName: 'By Jennifer Lawrence',
        ladkiNames: 'Thinker & Designer'
    }
]



export default function Home(props) {

    console.log(props.data)
    const [isEmpty, setIsEmpty] = useState(false);
    const router = useRouter();
    const [commonCity, setCommonCity] = useContext(cityContext)

    // const handleMouseOver = () => {
    //     setIsHovering(true);
    // };

    // const handleMouseOut = () => {
    //     setIsHovering(false);
    // };
    const [userDetail, setUserDetail] = useState({
        firstName: "",
        number: "",
        email: "",
        describeYourIssue: "",
    });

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
        <>
            <Head>
                <title>Expert Commercial Cleaning Services | Adn Commercial Cleaning</title>
                <meta
                    name='description'
                    content='Discover the difference with ADN Commercial Cleaning - your expert partner for spotless spaces and happy faces! Our cleaning excellence guarantees a pristine environment for your business. Contact us today!'
                />
                <link
                    rel="canonical"
                    href={`${process.env.NEXT_PUBLIC_STRIPE_API_PORT}`}
                    key="canonical"
                />
            </Head>

            <div className='w-full bg-white'>
                <div className='bg-white md:min-h-screen'>
                    <section id="hero" className="md:min-h-screen h-96 w-full flex justify-center items-center" style={{
                        backgroundImage: `url("Background.png")`,
                        backgroundSize: '100% 100%'
                    }}>
                        <div className="flex flex-col justify-center items-center">
                            <h1 className="text-white text-center md:text-[40px] text-3xl font-semibold md:w-[430px]">Best ADN Commercial Cleaning In <span>{commonCity}</span> </h1>
                            <p className="text-white text-center font-normal md:text-base text-xs mt-3">Spotless Spaces, Happy Faces: Cleaning Excellence for You!</p>
                            {/* <div className="flex flex-row justify-center items-center mt-3">
                            <div className="bg-white md:h-16 h-10 md:w-96  md:rounded-md rounded-xl  flex justify-between items-center px-3">
                                <input
                                    className="text-base text-custom-darkBlack font-medium outline-none w-full bg-white"
                                    placeholder="Enter Your Zip Code" />
                                <FaMapMarkerAlt className="text-custom-green h-9 w-10" />
                            </div>
                            <div className="bg-custom-green md:h-16 h-10 md:w-28  md:rounded-md flex justify-center items-center px-3 ml-5">
                                <button type="button" className="text-white md:text-2xl text-lg font-bold">Go</button>
                            </div>
                        </div> */}
                        </div>
                        {/* <video width="100%" height="100%" controls >
                        <source className="w-full h-full" src="./Videos/video1.mp4" type="video/mp4" />
                    </video> */}
                    </section>

                    <section id="ourServices" className="overflow-hidden">
                        <div className="md:h-32 h-16 flex justify-center items-center bg-custom-light">
                            <p className="text-custom-black text-center md:text-[40px] text-3xl font-semibold">Our Services</p>
                        </div>

                        {/* <div className="group md:h-[432px]  object-cover h-52 w-full flex flex-col justify-center items-center transform md:hover:h-[550px] hover:h-72  transition-all duration-500  cursor-pointer  hover:overflow-hidden "
                            style={{
                                backgroundImage: `url("Rectangle-1.png")`,
                                backgroundSize: '100% 100%',
                                objectFit: 'cover',
                            }}  >
                            <div className="group md:h-[432px] object-cover h-52 w-full flex flex-col justify-center items-center transform md:hover:h-[550px] hover:h-72 transition-all duration-500 cursor-pointer  hover:overflow-hidden  bg-[#00000065]">
                                <h2 className="text-white text-center md:text-[40px] text-2xl font-semibold ">Rental Cleaning</h2>
                                <div className="group-hover:block hidden transition-all duration-1000 px-3 md:px-0 	">
                                    <p className="text-white md:text-base text-sm font-normal text-center md:mt-5 md:w-[500px]">We focus on making your rental places super clean and inviting. Our friendly team works hard to ensure your
                                        properties are not just tidy but also really healthy for your tenants. We handle everything from deep cleaning to
                                        carpets and windows, and we're experts at making your spaces look awesome. With us, you get reliability,
                                        experienced pros, flexible options, and fair prices. Choose ADN Commercial
                                        Cleaning to give your rental spots
                                        a fantastic clean makeover.</p>
                                </div>
                            </div>
                        </div> */}

                        <div className="md:min-h-[432px] h-52 w-full group flex justify-center items-center transform md:hover:h-[550px] hover:h-72  transition-all duration-500  cursor-pointer" style={{
                            backgroundImage: `url("Rectangle-2.png")`,
                            backgroundSize: '100% 100%'
                        }}>
                            <div className="flex flex-col justify-center items-center md:px-0 px-5">
                                <h2 className="text-white md:text-[40px] text-2xl font-semibold">Office Cleaning</h2>
                                <div className="group-hover:block hidden transition-all duration-1000 px-3 md:px-0	">
                                    {/* animate-pulse  */}
                                    <p className="text-white md:text-base text-sm font-normal text-center md:mt-5 md:w-[500px]">we make your office sparkle! Our team specializes in keeping your workspace clean and fresh.
                                        From desks to common areas, we've got it covered with dusting, vacuuming, and disinfecting.
                                        We're all about reliability, professionalism, and attention to detail.</p>
                                    {/* <p className="text-white md:text-[22px] text-base font-normal text-center md:mt-5 md:w-[500px]">Lorem ipsum dolor sit amet consectetur. Faucibus urna platea convallis sagittis amet quis.</p>
                                <p className="text-white md:text-[22px] text-base font-normal text-center md:mt-5 md:w-[500px]">Lorem ipsum dolor sit amet consectetur. Faucibus urna platea convallis sagittis amet quis.</p> */}
                                </div>
                            </div>
                        </div>

                        {/* <div className="md:min-h-[432px] h-52 w-full group flex justify-center items-center transform md:hover:h-[550px] hover:h-72  transition-all duration-500  cursor-pointer" style={{
                            backgroundImage: `url("Rectangle-3.png")`,
                            backgroundSize: '100% 100%'
                        }}>
                            <div className="flex flex-col justify-center items-center md:px-0 px-5">
                                <h2 className="text-white md:text-[40px] text-2xl font-semibold">House Keeping</h2>
                                <div className="group-hover:block hidden transition-all duration-1000 px-3 md:px-0	">
                                    <p className="text-white md:text-base text-sm font-normal text-center md:mt-5 md:w-[500px]"> home's cleaning partner! We make housekeeping easy and stress-free. Our team is here to keep your home
                                        spotless and comfy, handling everything from cleaning rooms to organizing spaces. you get reliable and
                                        professional service with a keen eye for detail. Enjoy a clean and cozy home without the hassle</p>
                                </div>
                            </div>
                        </div> */}

                        <div className="md:min-h-[432px] group h-52 w-full flex flex-col justify-center items-center transform md:hover:h-[550px] hover:h-72  transition-all duration-500  cursor-pointer" style={{
                            backgroundImage: `url("Rectangle-4.png")`,
                            backgroundSize: '100% 100%'
                        }}>
                            <div className="flex flex-col justify-center items-center md:pt-32 pt-5 md:px-0 px-5">
                                <h2 className="text-white md:text-[40px] text-2xl font-semibold">Commercial Cleaning</h2>
                                <div className="group-hover:block hidden transition-all duration-1000 px-3 md:px-0">
                                    {/* animate-pulse  */}
                                    <p className="text-white md:text-base text-sm font-normal text-center md:mt-5 md:w-[500px]">your go-to for keeping your home safe from bugs! We're here to make sure pests don't bother you. Our team
                                        takes care of everything, from termites to rodents. With us, your home stays healthy and preserved.</p>
                                    {/* <p className="text-white md:text-[22px] text-base font-normal text-center md:mt-5 md:w-[500px]">Lorem ipsum dolor sit amet consectetur. Faucibus urna platea convallis sagittis amet quis.</p>
                                <p className="text-white md:text-[22px] text-base font-normal text-center md:mt-5 md:w-[500px]">Lorem ipsum dolor sit amet consectetur. Faucibus urna platea convallis sagittis amet quis.</p> */}
                                </div>
                            </div>
                            <div className="flex flex-col justify-center items-center md:pb-0 pb-5 mt-2">
                                <button className="text-white text-center text-lg font-bold bg-custom-darkGreen h-12 w-40 rounded-3xl" onClick={() => router.push('/service')}>See more</button>
                            </div>
                        </div>
                    </section>

                    <section id="about" className="w-full flex flex-col  items-center bg-custom-light md:pb-10 pb-0 md:pt-10 pt-5 md:px-0 px-5">
                        <p className="text-custom-black text-center md:text-[40px] text-3xl font-semibold">About us</p>
                        <h3 className="text-custom-black text-center md:text-base text-sm font-normal md:w-[650px] pt-5">At ADN Commercial Cleaning Company, we've been providing expert commercial cleaning services.</h3>
                        <div className="flex flex-col justify-center items-center pt-5 pb-10">
                            <button className="text-white text-center text-lg font-bold bg-custom-darkGreen h-12 w-40 rounded-3xl" onClick={() => router.push('/about')}>See more</button>
                        </div>
                        <div className="md:flex justify-center items-start w-full max-w-6xl">
                            {Products?.map((item, i) => (<div key={i} className="flex w-full flex-col justify-center items-center">
                                <div className="h-44 w-44 bg-custom-darkGreen rounded-full flex justify-center items-center">
                                    <img className="h-32 w-32" src={item?.img} />
                                </div>
                                <p className="text-custom-black text-center md:text-base text-sm font-semibold py-5">{item?.name}</p>
                                <p className="text-custom-black text-center md:text-base text-sm font-normal md:w-64 w-full md:pb-0 pb-5">{item?.desc}</p>
                            </div>))}
                        </div>
                    </section>

                    <section id="blogs" className="w-full flex flex-col  items-center bg-custom-light pt-8 md:px-0 px-5">
                        <p className="text-custom-black text-center md:text-[40px] text-3xl font-bold mb-8">Blogs</p>
                        <div className="grid md:grid-cols-4 grid-cols-1 justify-center items-center md:gap-5 max-w-7xl ">
                            {props.data?.slice(0, 4)?.map((item, i) => (<Link href={`/blogs/${item._id}`} key={i} className="bg-custom-darkGreen h-auto md:w-72 w-full rounded-[5px] mb-8 relative">
                                <img className="md:h-48 md:w-72 w-full object-cover rounded-t-[5px]" src={item?.blog_image} />
                                <button className="text-custom-darkGreen text-center text-xs font-bold bg-[#CBCDCF] h-7 w-20 rounded-lg absolute top-5	right-5	">Cleaning</button>
                                <div className="p-5">
                                    <p className="text-white text-xs font-normal">{moment(item.createdAt).format('DD-MMM-YYYY')}</p>
                                    <h3 className="text-white text-lg font-bold my-2 line-clamp-1">{item?.blog_title}</h3>
                                    <p className="text-white text-sm font-normal  line-clamp-4 overflow-y-hidden">{item?.blog_content}</p>
                                    {/* <div className="grid grid-cols-4  w-full border-t border-white pt-5 mt-5">
                                    <div>
                                        <img src={'/Ellipse-1.svg'} />
                                    </div>
                                    <div className="col-span-3 flex flex-col justify-center items-start">
                                        <p className="text-white text-sm font-bold">{'By Jennifer Lawrence'}</p>
                                        <p className="text-white text-sm font-normal">{'Thinker & Designer'}</p>
                                    </div>
                                </div> */}
                                </div>
                            </Link>))}
                        </div>
                    </section>

                    <Cities props={props} />

                    <section id="contact" className="md:min-h-screen w-full flex justify-center items-center" style={{
                        backgroundImage: `url("Rectangle-5.png")`,
                        backgroundSize: '100% 100%'

                    }}>
                        <div className="flex flex-col md:p-0 p-5 my-20">
                            <div className="flex flex-col justify-center items-center max-w-2xl">
                                <p className="text-white text-center md:text-[40px] text-3xl font-semibold pb-5">Contact Section</p>
                                <p className="text-white text-center md:text-base text-sm font-normal pb-5 leading-[30px]">Ready to experience top-notch cleaning services? Have questions? Contact us for more details</p>
                                <div className="grid md:grid-cols-2 w-full gap-5 pb-5">
                                    <div>
                                        <p className="text-white text-xsfont-semibold">Name</p>
                                        <input className="w-full md:h-[60px] h-10 outline-none bg-custom-green text-white pl-5" type="text" value={userDetail.firstName} onChange={(text) => {
                                            setUserDetail({
                                                ...userDetail,
                                                firstName: text.target.value,
                                            });
                                        }} />
                                        {isEmpty && userDetail.firstName === "" && (
                                            <p className="text-red-700 mt-1">Name is required</p>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-white text-xsfont-semibold">Phone Number</p>
                                        <input className="w-full  md:h-[60px] h-10 outline-none bg-custom-green text-white pl-5" type="number" value={userDetail.number} onChange={(text) => {
                                            setUserDetail({
                                                ...userDetail,
                                                number: text.target.value,
                                            });
                                        }} />
                                        {isEmpty && userDetail.number === "" && (
                                            <p className="text-red-700 mt-1">Phone Number is required</p>
                                        )}
                                    </div>
                                </div>
                                <div className="w-full pb-5">
                                    <p className="text-white text-xsfont-semibold">Email Address</p>
                                    <input className="w-full md:h-[60px] h-10 outline-none bg-custom-green text-white pl-5" type="text" value={userDetail.email} onChange={(text) => {
                                        setUserDetail({
                                            ...userDetail,
                                            email: text.target.value,
                                        });
                                    }} />
                                    {isEmpty && userDetail.email === "" && (
                                        <p className="text-red-700 mt-1">Email is required</p>
                                    )}
                                </div>
                                <div className="w-full pb-5">
                                    <p className="text-white text-xsfont-semibold">Message</p>
                                    <textarea rows="4" className="w-full md:h-[60px] h-10 outline-none bg-custom-green text-white pl-5" type="text" value={userDetail.describeYourIssue} onChange={(text) => {
                                        setUserDetail({
                                            ...userDetail,
                                            describeYourIssue: text.target.value,
                                        });
                                    }}></textarea>
                                    {isEmpty && userDetail.describeYourIssue === "" && (
                                        <p className="text-red-700 mt-1">Message is required</p>
                                    )}
                                </div>
                            </div>
                            <div className="flex flex-col md:justify-end justify-center md:items-end items-center md:mb-10">
                                <button onClick={submit} className="text-white text-center text-lg font-bold bg-custom-darkGreen h-12 w-40 rounded-3xl">Submit</button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    )
}
export async function getServerSideProps() {
    const data = (await axios.get(`${ConstantsUrl}get-blog?website=COMMERCIAL`)).data.data
    const blogCategoryData = (await axios.get(`${ConstantsUrl}getblogcategory`)).data.data
    const locations = (await axios.get(`${ConstantsUrl}get-cities`)).data.data.cities
    console.log(data)
    return {
        props: {
            data,
            blogCategoryData,
            locations
        }
    };
}