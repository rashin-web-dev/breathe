// "use client"
import ContactUs from "@/pages/contact-us/contact-us";
export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
const page = () => {
  return (
    <>
        <ContactUs />
    </>
  )
}

export default page;
