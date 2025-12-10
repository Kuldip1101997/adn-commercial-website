import React, { useEffect, useState } from "react";

import { MdEmail } from "react-icons/md";
import { CiFacebook, CiInstagram, CiTwitter, CiLinkedin } from "react-icons/ci";
import { useRouter } from "next/router";
import { FiInstagram } from "react-icons/fi";
import { FaTwitter, FaTiktok } from "react-icons/fa";
import { MdCall } from "react-icons/md";

function Footer(props) {
  const router = useRouter();
  const [services, setServices] = useState([]);
  const [email, setEmail] = useState("");

  // useEffect(() => {
  //   getServices();
  // }, []);

  // const getServices = () => {
  //   props.loader(true);
  //   Api("get", `service/allservices`, "", router).then(
  //     (res) => {
  //       console.log("res================>", res);
  //       props.loader(false);

  //       if (res?.status) {
  //         setServices(res?.data?.services);
  //       } else {
  //         console.log(res?.data?.message);
  //         props.toaster({ type: "error", message: res?.data?.message });
  //       }
  //     },
  //     (err) => {
  //       props.loader(false);
  //       console.log(err);
  //       props.toaster({ type: "error", message: err?.data?.message });
  //       props.toaster({ type: "error", message: err?.message });
  //     }
  //   );
  // };

  const subscribe = () => {
    if (!email) {
      return;
    }
    if (!checkEmail(email)) {
      props.toaster({ type: "error", message: "Email is invalid" });
      return;
    }
    props.loader(true);
    Api("post", `add-subscriber`, { email }, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setEmail("");
          props.toaster({
            type: "success",
            message: "succesfully subscribed",
          });
          // Your email is saved successfully
        } else {
          console.log(res?.data?.message);
          props.toaster({ type: "error", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.data?.message });
        // props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  return (
    <div>
      <div className="bg-custom-green">
        <div className="max-w-7xl mx-auto h-full">
          <div className="grid md:grid-cols-3 grid-cols-1  py-10 md:px-0 px-5">
            <div className="md:pb-0 pb-5">
              <p className="text-white text-[25px] font-semibold md:text-start text-center">Links</p>
              <p className="text-white text-base font-normal md:text-start text-center cursor-pointer" onClick={() => router.push('/')}>Home</p>
              <p className="text-white text-base font-normal md:text-start text-center cursor-pointer" onClick={() => router.push('/about')}>About us</p>
              <p className="text-white text-base font-normal md:text-start text-center cursor-pointer" onClick={() => router.push('/blogs')}>Blogs</p>
              <p className="text-white text-base font-normal md:text-start text-center cursor-pointer" onClick={() => router.push('/service')}>Services</p>
              <p className="text-white text-base font-normal md:text-start text-center cursor-pointer" onClick={() => router.push('/contact')}>Contact us</p>
            </div>

            <div className="md:pb-0 pb-5">
              <p className="text-white text-[25px] font-semibold text-center">Social media</p>
              <div className="flex flex-row justify-center items-center gap-3">
                {/* <FiInstagram className="h-10 w-10 text-white" onClick={() => window.open("https://www.instagram.com/adn_cleaning_services/", "_blank")} />
                <FaTwitter className="h-10 w-10 text-white mx-2" />
                <FaTiktok className="h-10 w-10 text-white" /> */}
                <div>
                  <a
                    href="https://www.facebook.com/ADNCLEANING/?modal=admin_todo_tour"
                    target="_blank"
                  >
                    <img
                      src="/Group 455.png"
                      className="h-12 w-12"
                      alt="ADN cleaning service"
                    />
                  </a>
                </div>
                <div>
                  <a
                    href="https://www.instagram.com/adn_cleaning_services/"
                    target="_blank"
                  >
                    <img
                      src="/Group 456.png"
                      className="h-12 w-12"
                      alt="ADN cleaning service"
                    />
                  </a>
                </div>
                <div>
                  <a
                    href="https://www.linkedin.com/company/adn-cleaning-services/"
                    target="_blank"
                  >
                    <img
                      src="/Group 458.png"
                      className="h-12 w-12"
                      alt="ADN cleaning service"
                    />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:items-end items-center">
              <p className="text-white text-[25px] font-semibold md:text-end text-center">Contact Info</p>
              <div className="flex justify-center items-center">
                <MdCall className="text-white h-5 w-5" />
                <a href="tel:020 8933 37 61" className="text-white text-base font-normal md:text-end text-center ml-2">020 8933 37 61</a>
              </div>
              {/* <a href="tel:02089333761" className="text-white text-base font-normal md:text-end text-center">+1(123) 456-789</a> */}
              <div className="flex justify-center items-center">
                <MdEmail className="text-white h-5 w-5" />
                <a href="mailto:info@adncleaningservices.co.uk" className="text-white text-base font-normal md:text-end text-center ml-2">info@adncleaningservices.co.uk</a>
              </div>
            </div>

          </div>

          <div className="flex justify-center items-center pb-5 md:px-0 px-5">
            <p className="text-white text-sm font-normal text-center">© 2023 ADN Commercial Cleaning | All Rights Deserved</p>
          </div>
        </div>
      </div>
      {/* <div className="bg-white py-5 px-3 border-t border-[#D4D4D4]">
        <p className="text-[#525C60] md:text-lg font-normal text-center">
          Copyright © <span className="font-bold">Byzantine</span>  | Designed by <a target="_blank" href="https://jjowenltd.co.uk/" className="font-bold">jj Owen</a>
        </p>
      </div> */}
    </div>
  );
}

export default Footer;
