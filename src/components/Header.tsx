import React from "react";

const Header = () => {
  return (
    <div className="w-full flex justify-between py-2.5 px-6 z-100">
      <div className="text-[24px] font-semibold">Quiz app</div>
      <img src="/avatar.png" alt="Logo" className="w-8 h-8"></img>
    </div>
  );
};

export default Header;
