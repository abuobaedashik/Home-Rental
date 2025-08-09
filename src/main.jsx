import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import MainLayout from "./Components/MainLayout";
import './index.css';


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="max-w-[1920px] mx-auto ">
      <MainLayout />
    </div>
  </StrictMode>
);
