import { ConstantsUrl } from '@/services/service'
import axios from 'axios'
import moment from 'moment/moment'
import Link from 'next/link'
import React from 'react'
import Head from "next/head";

const Index = (props) => {
    console.log(props.data)
    return (
        <div>
            <Head>
                <title>Unlock Insights: Explore Our Latest Commercial Cleaning Blogs</title>
                <meta
                    name='description'
                    content={`Dive into a wealth of knowledge with ADN Commercial Cleaning's latest blogs. Discover expert insights and tips on commercial cleaning practices to elevate your business.`} />
                <link
                    rel="canonical"
                    href={`${process.env.NEXT_PUBLIC_STRIPE_API_PORT}/blogs`}
                    key="canonical"
                />
            </Head>
            <section className="md:min-h-screen h-96 w-full flex justify-center items-center" style={{
                backgroundImage: `url("/Background.png")`,
                backgroundSize: '100% 100%'
            }}>
                <div className=" px-2 md:px-0 md:max-w-7xl mx-auto w-full flex flex-col justify-center items-center md:items-start text-white text-center md:text-left">
                    <h1 className='text-3xl md:text-[40px] font-bold text-white'>Our Blogs</h1>
                    <p className='text-sm md:text-base font-normal text-white pt-5'>Discover a World of Insights: Our Latest Blogs on Commercial cleaning</p>

                </div>
            </section>
            <div className='max-w-7xl mx-auto py-10 px-2 md:px-0'>
                <h2 className='text-3xl text-[40px] font-bold text-center'>OUR BLOGS</h2>
                <div className='w-full grid md:grid-cols-3 grid-cols-2 md:gap-6 gap-4 mt-6'>
                    {
                        props.data &&
                        props.data.map((blog, idx) => (
                            <Link href={`blogs/${blog._id}`} key={idx} className='w-full rounded-md overflow-hidden bg-custom-darkGreen'>
                                <div className='w-full'>
                                    <img src={blog.blog_image} alt="" className='w-full md:h-[300px] h-[150px] object-cover' />
                                </div>
                                <div className='text-center space-y-3 p-4 text-white'>
                                    <h3 className='text-xl font-semibold line-clamp-1 text-[15px] md:text-lg'>{blog?.blog_title}</h3>
                                    <p>{moment(blog.createdAt).format('DD-MMM-YYYY')}</p>
                                    <p className='line-clamp-4 text-sm md:text-base text-white'>{blog.blog_content}</p>
                                </div>
                            </Link>

                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export async function getServerSideProps() {
    const data = (await axios.get(`${ConstantsUrl}get-blog?website=COMMERCIAL`)).data.data
    const blogCategoryData = (await axios.get(`${ConstantsUrl}getblogcategory`)).data.data
    console.log(data)
    return {
        props: {
            data,
            blogCategoryData
        }
    };
}

export default Index