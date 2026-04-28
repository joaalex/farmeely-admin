import React from "react";

const Spinner = () => {
  return (
    <div
      className="animate-spin inline-block size-4 border-[3px] border-current border-t-transparent  rounded-full"
      role="status"
      aria-label="loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Spinner;
