import React from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const GenerateSummary = () => {
  return (
    <div className="bg-card mt-12 w-[856px] h-[442px] px-7 ml-[256px] ">
      <div className="pt-7 text-[24px]">Article Quiz Generator</div>
      <div className="mt-2 text-[#71717A] text-16px]">
        Paste your article below to generate a summarize and quiz question. Your
        articles will saved in the sidebar for future reference.
      </div>
      <div className="mt-5 text-[#71717A]">Article title</div>
      <Input
        className="h-10  mb-5"
        placeholder="Enter a title for your article..."
      />
      <div className="text-[#71717A]">Article content</div>
      <Input
        className="h-30"
        placeholder="Paste your article content here..."
      />
      <Button className="text-[14px] bg-gray-300 my-5">Generate summary</Button>
    </div>
  );
};

export default GenerateSummary;
