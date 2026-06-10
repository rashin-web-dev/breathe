import UserPanel from "@/pages/user-panel/user-panel";
export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
const page = () => {
  return (
    <>
      {/* <AuthGuard needToken={true}> */}
        <UserPanel />
      {/* </AuthGuard> */}
    </>
  );
};

export default page;
