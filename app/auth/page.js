
import Auth from "@/pages/auth/auth";
export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

const page = () => {
  return (
    <div className="!bg-gradient-to-r from-[#eff9fd] to-[#fcfff3] !w-full">
        <Auth />
    </div>
  )
}

export default page;
