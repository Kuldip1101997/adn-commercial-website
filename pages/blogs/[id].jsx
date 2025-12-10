import { ConstantsUrl } from '@/services/service';
import axios from 'axios';
import moment from 'moment';
import React from 'react'
import Head from "next/head";

const Blog = (props) => {
    console.log(props)
    return (
        <div>
            <Head>
                <title>Unlock Insights: Explore Our Latest Commercial Cleaning Blogs</title>
                <meta
                    name='description'
                    content={`Dive into a wealth of knowledge with ADN Commercial Cleaning's latest blogs. Discover expert insights and tips on commercial cleaning practices to elevate your business.`} />
                <link
                    rel="canonical"
                    href={`${process.env.NEXT_PUBLIC_STRIPE_API_PORT}/blogs/${props.data._id}`}
                    key="canonical"
                />
            </Head>
            <section className="md:min-h-screen h-96 w-full flex justify-center items-center relative" style={{
                backgroundImage: `url(${props.data.blog_image})`,
                backgroundSize: '100% 100%'
            }}>
                <div className='absolute top-0 left-0 bg-black/20 w-full h-full'>

                </div>
                <div className="relative px-2 md:px-0 max-w-7xl mx-auto flex flex-col justify-center items-center md:items-start text-white text-center md:text-left">
                    <h1 className='text-3xl md:text-[40px] font-bold text-white'>{props.data.blog_title}</h1>
                    <p className='text-sm md:text-base font-normal text-center w-full'>{moment(props.data.createdAt).format('DD-MMM-YYYY')}</p>

                </div>
            </section>
            <div className='max-w-7xl mx-auto py-10 px-3 md:px-0'>
                <p className='text-custom-gray md:text-lg text-base font-semibold font-nunito leading-[25px] mb-5 capitalize'>{props.data.blog_content}</p>

                {props.data?.blog?.map((item, i) => (
                    <div key={i}>
                        <div className="py-5">
                            <p className="text-custom-orange text-3xl	font-bold	capitalize">
                                {item?.title}
                            </p>
                        </div>
                        <div
                            className={`grid ${item?.image === undefined || item?.services?.length === 0
                                ? "md:grid-cols-1 grid-cols-1 md:gap-0 gap-0"
                                : "md:grid-cols-2 grid-cols-1 md:gap-10 gap-0"
                                }   md:pb-10 pb-5`}
                        >
                            <div>
                                <img className="w-full rounded-[30px]" src={item?.image} />
                            </div>
                        </div>
                        <div className="md:pb-5">
                            <div className="text-custom-gray md:text-base text-sm font-semibold font-nunito leading-[25px] capitalize bg-white" dangerouslySetInnerHTML={{ __html: item?.content }}>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>


    )
}

export async function getServerSideProps(context) {
    //console.log(params.id)
    const data = (await axios.post(`${ConstantsUrl}getBlogById`, { id: context.query.id })).data
    //console.log('hello--------',data.data)
    return {
        props: {
            data: data.data,
        }
    };
}

export default Blog