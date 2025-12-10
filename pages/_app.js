// import '@/styles/globals.css'

// export default function App({ Component, pageProps }) {
//   return <Component {...pageProps} />
// }

import Layout from "@/components/Layout";
import Loader from "@/components/loader";
import Toaster from "@/components/toaster";
import { useEffect, useState, createContext } from "react";
import { useRouter } from "next/router";
import "../styles/globals.css";
import Navbar from "@/components/navbar";
// import Swal from "sweetalert2";

export const Context = createContext();
export const userContext = createContext();
export const cityContext = createContext();
function MyApp({ Component, pageProps }) {
  const [initial, setInitial] = useState({ label: "English", id: "en" });
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState({});
  const [pageURL, setPageURL] = useState("");
  const [isNativeShare, setNativeShare] = useState(false);
  const [data, setData] = useState();
  const [toast, setToast] = useState({
    type: "",
    message: "",
  });

  const router = useRouter();
  const [commonCity, setCommonCity] = useState('London')

  useEffect(() => {
    localStorage.setItem('commonCity', JSON.stringify(commonCity))
  }, [commonCity]);

  useEffect(() => {
    setOpen(open);
  }, [open]);

  // useEffect(() => {
  //   setData(constant(initial?.id))
  // }, [initial])

  useEffect(() => {
    setToast(toast);
    if (!!toast.message) {
      setTimeout(() => {
        setToast({ type: "", message: "" });
      }, 5000);
    }
  }, [toast]);


  const getUserDetail = () => {
    const user = localStorage.getItem("userDetail");
    if (!!user) {
      setUser(JSON.parse(user));
      router.replace("/");
    } else {
      if (router.route !== "/" && router.route !== "/signup") {
        router.push("/");
      }
    }
  };
  const displayToast = () => {
    // Swal.fire({
    //   position: "center",
    //   icon: toast.type,
    //   title: toast.message,
    //   showConfirmButton: true,
    // })
  }


  return (
    <userContext.Provider value={[user, setUser]}>
      <cityContext.Provider value={[commonCity, setCommonCity]}>
        <Context.Provider value={[initial, setInitial]}>
          <Loader open={open} />
          <div className="fixed right-5 bg-slate-50 top-28 shadow-xl min-w-max z-50">
            {!!toast.message && (
              <Toaster type={toast.type} message={toast.message} />
            )}
          </div>

          <Layout loader={setOpen} toaster={setToast} constant={data}>
            <Loader open={open} />
            <div className="fixed right-5 bg-slate-50 top-28  shadow-xl rounded-lg min-w-max z-50 border-custom-orange border">
              {!!toast.message && (
                //<Toaster type={toast.type} message={toast.message} />
                displayToast()
              )}
            </div>
            <Component
              {...pageProps}
              loader={setOpen}
              toaster={setToast}
              language={initial}
              user={user}
            />
          </Layout>
        </Context.Provider>
      </cityContext.Provider>
    </userContext.Provider>
  );
}

export default MyApp;

