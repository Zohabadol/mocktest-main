import { getToken } from "@/utils/helpers"
import { getToken } from "@/utils/helpers";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export const isAuth=(Component)=>{
 return function ProtectedPage(props ) {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [authenticated, setAuthenticated] = useState(false);

    useEffect(() => {
      const token =  getToken();

      if (!token) {
        router.replace(`/auth/log-in?redirect=${router.asPath}`); 
      } else {
        setAuthenticated(true);
      }
      setLoading(false);
    }, [router]);

    if (loading) return <div className="flex justify-center items-center">Loading...</div>;
    return authenticated ? <WrappedComponent {...props} /> : null;
  };
}