/* eslint-disable react-hooks/exhaustive-deps */
import Footer from "./Footer";
import Header from "./Header";
import { useRouter } from "next/router";

import { useEffect, useState, useContext, useRef } from "react";
import { userContext } from "../pages/_app";
import Service from "@/components/Service";
import Works from "@/components/Works";
import Cleaning from "@/components/Cleaning";
import Navbar from "./navbar";

// import constant from "./constant";

const Layout = ({ children, loader, toaster, constant }) => {
  const [user, setUser] = useContext(userContext);
  const router = useRouter();
  const contentRef = useRef()

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    router.events.on("routeChangeComplete", () => {
      loader(false);
      // setTimeout(() => {
      //   contentRef?.current?.scrollIntoView({ behavior: "smooth", })
      // }, 500);
      // setTimeout(() => {
      //   goToTop()
      // }, 1000);
    });
    router.events.on("routeChangeStart", () => {
      loader(true);
    });

  }, []);

  return (
    <>
      <div>
        <div className="  flex-col bg-white relative">
          {/* md:pt-28 pt-20 */}
          {/* mt-28 " style={{
          height: 'calc(99vh-112px)'
        }} */}
          <div className="!z-50 fixed w-full top-0">
            <Navbar
              user={user}
              setUser={setUser}
              loader={loader}
              toaster={toaster}
            />
          </div>
          {/* <div className="z-0 fixed md:top-28 top-20 bottom-0 overflow-auto right-0 left-0  flex-1"> */}
          <main ref={contentRef} className={" h-full flex-1 md:pt-28 pt-20"}>

            {children}

          </main>
          <Footer loader={loader} toaster={toaster} />
          {/* </div> */}
        </div>

      </div>
    </>
  );
};

export default Layout;
