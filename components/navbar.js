import React, { useState } from "react";
import { useRouter } from "next/router";
import { MdNavigateNext } from "react-icons/md";
import { isMobile } from 'react-device-detect';


const menuItems = [
  {
    href: "/",
    title: "Home",
    sub: false,
  },
  {
    href: "/about",
    title: "About us ",
    sub: false,
  },
  // {
  //   href: "/service",
  //   title: "Services",
  //   sub: false,
  // },
  {
    // href: "home#services",
    title: "Services",
    // id: "home",
    active: false,
    sub: true,
    subMenu: [
      { title: "Office Cleaning Services", active: false, href: "/services/office-cleaning-services" },
      {
        title: "Commercial Cleaning Services", active: false,
        // href: "/services/commercial-cleaning",
        submenu: [
          { title: "Commercial Cleaning", active: true, href: "/services/commercial-cleaning", },
          { title: "Charity Cleaning", active: true, href: "/services/commercial-cleaning/charity-cleaning" },
          { title: "Covid-19 Cleaning", active: true, href: "/services/commercial-cleaning/covid-cleaning" },
          { title: "Coworking Office", active: true, href: "/services/commercial-cleaning/coworking-office" },
          { title: "School Cleaning", active: true, href: "/services/commercial-cleaning/school-cleaning" },
          { title: "Embassy Cleaning", active: true, href: "/services/commercial-cleaning/embassy-cleaning" },
          { title: "Financial Cleaning", active: true, href: "/services/commercial-cleaning/financial-cleaning" },
          { title: "Hotel Cleaning", active: true, href: "/services/commercial-cleaning/hotel-cleaning" },
          { title: "Law Firms", active: true, href: "/services/commercial-cleaning/law-firms" },
          { title: "Leisure Cleaning", active: true, href: "/services/commercial-cleaning/leisure-cleaning" },
          { title: "Studio Cleaning", active: true, href: "/services/commercial-cleaning/studio-cleaning" },
          { title: "Property Cleaning", active: true, href: "/services/commercial-cleaning/property-cleaning" },
          { title: "Kitchen Cleaning", active: true, href: "/services/commercial-cleaning/kitchen-cleaning" },
        ],
      },
      { title: "Contract Cleaning Services", active: false, href: "/services/contract-cleaning-services" },
    ],
  },
  {
    href: "/blogs",
    title: "Blogs",
    sub: false,
  },
  {
    href: "/contact",
    title: "Contact",
    sub: false,
  },
];

const Navbar = (props) => {
  const router = useRouter();
  const [navbar, setNavbar] = useState(false);
  const [showSub, setShowSub] = useState("");

  const [services, setServices] = useState([]);
  const [title, setTitle] = useState("HOME");
  const [logInButoon, setLogInButton] = useState("");

  const [menus, setMenus] = useState(menuItems);
  const selecOpt = (menu) => {
    if (menu.active) {
      menu.active = false
    } else {
      menu.active = true
    }
    // menu.active = !menu.active;

    // const m = menus.map((ele) => {
    //   console.log(ele?.id === menu.id);
    //   if (ele?.id === menu.id) {
    //     ele.active = true;
    //   } else {
    //     ele.active = false;
    //   }
    //   return ele;
    // });
    console.log(menu);
    setMenus([...menus]);
  };

  const selecSubOpt = (sub, menu) => {
    sub.active = !sub.active;

    const m = menu.map((ele) => {
      if (ele?.title === sub.title) {
        ele.active = true;
      } else {
        ele.active = false;
      }
      return ele;
    });
    console.log(m);
    setMenus([...menus]);
  };

  const removeOpt = (menu) => {
    const m = menus.map((ele) => {
      ele.active = false;

      return ele;
    });
    console.log(m);
    setMenus([...menus]);
  };

  const removeSubOpt = (sub, menu) => {
    const m = menus?.map((ele) => {
      ele.active = false;
      const sm = ele?.subMenu?.map((el) => {
        el.active = false;

        return el;
      });
      return ele;
    });
    console.log(m);
    setMenus([...menus]);
  };

  return (
    <nav className={`flex justify-center  md:h-28 min-h-max ${navbar ? 'h-auto' : 'h-20'}  bg-white w-full z-50 md:p-0 p-3`}>
      <div className="flex md:max-w-7xl mx-auto w-full justify-between items-center ">
        <div className="container items-center  justify-between w-full grid md:grid-cols-7">
          <div className="flex justify-left items-center col-span-2">
            <div className={`flex justify-left items-center `}>
              <img className=" md:h-16 h-10 object-contain cursor-pointer" src="/Logo.png" onClick={() => router.push('/')} />
              <img className="md:h-auto h-10" src="/adn-commercial-cleaning.png" />
            </div>
          </div>

          <div className="md:hidden flex md:order-2 col-span-5 justify-end">
            <button
              onClick={() => setNavbar(!navbar)}
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="inline-flex self-end items-center p-2 text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 "
              aria-controls="navbar-sticky"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-6 h-6"
                aria-hidden="true"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div>

          <div className="md:justify-end justify-start  w-full  md:col-span-5 col-span-7 flex">
            <div
              className={`flex-1 justify-self-end  max-w-max md:block pb-0 md:mt-0 ${navbar ? "block" : "hidden"
                }`}
            >
              <ul className="flex md:items-center flex-col p-2 mt-1 md:h-20 rounded-lg bg-custom-theme  md:flex-row md:space-x-12 md:mt-0 md:text-sm md:font-medium md:border-0  md:pl-0 pl-3">
                {menus.map((menu, i) => (
                  <li key={i}>
                    <div className="flex">
                      <div className="group ">
                        <div className="md:h-16 h-10 flex items-center">
                          <div
                            onMouseEnter={() => {
                              if (menu.sub && !isMobile) {
                                selecOpt(menu)

                              }
                            }}
                            onClick={() => {
                              if (menu.sub) {
                                console.log(menu)
                                if (!menu?.active) {
                                  selecOpt(menu)
                                } else {
                                  // menu.active = false
                                  // setMenus([...menus])
                                  removeOpt(menu);
                                }
                              } else {
                                router.push(menu.href), setNavbar(!navbar)
                              }
                            }}
                            className="block md:text-lg font-normal cursor-pointer text-sm py-1  justify-self  pl-0  text-custom-green   md:text-center "
                            aria-current="page"
                          >
                            {menu.title}
                          </div>
                        </div>
                      </div>
                    </div>
                    {menu?.active && (
                      <div className="bg-white  md:absolute top-28 shadow-md z-50 cursor-pointer	w-80">
                        {menu.subMenu?.map((s, indx) => (
                          <div key={indx} className="relative">
                            <div
                              className="flex justify-between items-center px-3 hover:bg-custom-green hover:text-white "
                              onClick={() => {
                                if (s?.href) {
                                  router?.push(s?.href);
                                  removeSubOpt(menu);
                                  setNavbar(!navbar)
                                } else {
                                  if (s.active) {
                                    s.active = false
                                    setMenus([...menus])
                                    // removeSubOpt(menu);
                                  } else {
                                    selecSubOpt(s, menu.subMenu)
                                  }

                                }
                                // selecSubOpt(s, menu.subMenu)
                              }}
                              onMouseEnter={() => { if (!isMobile) selecSubOpt(s, menu.subMenu) }}
                            >
                              <p className="  hover:text-white py-3  ">{s.title}</p>
                              {s?.submenu !== undefined && (
                                <MdNavigateNext className="hover:text-white" />
                              )}
                            </div>
                            {s?.submenu !== undefined && s.active && (
                              <div
                                className="bg-white  md:absolute -left-80  w-80 top-0 shadow-md z-50 cursor-pointer	 overflow-auto md:h-auto h-80"
                              >
                                {
                                  s?.submenu?.map((sm, inx) => (
                                    <div key={inx}
                                      className="flex justify-between items-center px-3 group hover:bg-custom-green hover:text-white text-black  md:pl-3 pl-10"
                                      onClick={() => {
                                        router?.push(sm?.href);
                                        removeSubOpt(menu);
                                        setNavbar(!navbar)
                                      }}
                                    >
                                      <p className="  group-hover:text-white py-2  text-black">
                                        {sm.title}
                                      </p>
                                    </div>
                                  ))
                                }
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            {/* <div>
            <p className="text-white md:text-lg font-nunito font-bold hover:font-bold text-sm py-1  justify-self  pl-0  md:text-center ">+44(0)203 105 1636</p>
            </div> */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;