import { UserButton } from "@clerk/nextjs";
import React from "react";

const Header = () => {
  return (
    <div className="w-full h-20 flex justify-end items-center p-10">
      {/* <div className="text-[24px] font-semibold">Quiz app</div> */}
      <UserButton />
    </div>
  );
};

export default Header;
