import { cityContext } from '@/pages/_app';
import { Api, ConstantsUrl } from '@/services/service';
import axios from 'axios';
import { useRouter } from 'next/router';
import React, { useContext, useState } from 'react'
import Swal from 'sweetalert2';

export const Cities = ({ props }) => {
    console.log(props, props?.locations)
    const [locations, setLocations] = useState(props?.locations);
    const [seeMoreList, setSeeMoreList] = useState(false);
    const router = useRouter();
    const [commonCity, setCommonCity] = useContext(cityContext)

    const checkCode = (c, fromCities) => {
        props.loader(true);
        Api("get", `service/available/${c}`, "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status && res?.data?.available) {
                    Swal.fire({
                        position: "center",
                        icon: 'success',
                        title: res?.data?.message,
                        showConfirmButton: true,
                    })
                    //props.toaster({ type: "success", message: res?.data?.message });
                    localStorage.setItem("code", c);
                    router.push(`booking/service-detail?step=2&code=${c}`);
                } else {
                    //  console.log(res?.data?.message);
                    if (!fromCities)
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
    };

    const goToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <section className='w-full relative flex items-center justify-center text-black  '>
            {
                <div className='md:mx-20 mx-5 text-center w-full grid grid-cols-1 gap-4 md:gap-8 '>
                    <h2 className="font-medium text-4xl mt-4  gap-2 text-center justify-center text-custom-black">Domestic Cleaners <span className='text-custom-darkGreen'>Near Me</span></h2>
                    <div className="flex flex-col items-center justify-center text-left mt-4">
                        <div className="flex flex-wrap mx-auto max-w-6xl w-full py-5 gap-4 justify-center">
                            {locations?.slice(0, seeMoreList ? locations.lenght : 18)
                                ?.map((item, i) => (
                                    <button

                                        onClick={() => {
                                            goToTop()
                                            setCommonCity(item?.city)
                                            // checkCode(item.code, true);
                                        }}
                                        key={i}
                                        className="border border-black text-black md:text-2xl rounded-md p-2 font-nunito hover:border-custom-darkGreen hover:text-custom-darkGreen"
                                    >
                                        {item?.city}
                                    </button>
                                ))}
                        </div>
                        <div className="flex justify-center items-center md:py-0 py-5 mt-5">
                            <button

                                onClick={() => {
                                    setSeeMoreList(!seeMoreList);
                                }}
                                type="button"
                                className="text-white bg-custom-darkGreen  flex justify-center items-center  md:text-[26px]  font-nunito text-md text-center md:h-14 h-10	w-48 rounded-full	md:mb-5"
                            >
                                See {seeMoreList ? "less" : "more"}

                            </button>
                            {/* onClick={() => router.push("/blog")} */}
                        </div>
                    </div>
                </div>
            }
        </section>
    )
}
