"use client";

import { Navbar } from "../layout/navbar";

export const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="page-wrapper">
      <Navbar />
      {children}
    </div>
  );
};
