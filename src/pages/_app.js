import { AuthProvider } from "@/components/context/AuthContext";
import { LayoutPageWrapper } from "@/components/layout";
import "@/styles/globals.css";
import { ToastContainer } from "react-toastify";


export default function App({ Component, pageProps,router }) {
  return (<AuthProvider>
    <LayoutPageWrapper router={router}>
   
   
   <Component {...pageProps} />

 <ToastContainer/>
</LayoutPageWrapper>
  </AuthProvider>)
}
