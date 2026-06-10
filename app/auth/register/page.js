// "use client"

import Auth from "@/pages/auth/auth";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
const page = () => {
  return (
    <>
        <Auth />
    </>
  )
}

export default page;
