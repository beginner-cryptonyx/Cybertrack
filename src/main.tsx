import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home.tsx";
import About from "./pages/About.tsx";
import ContactUs from "./pages/ContactUs.tsx";
import Service from "./pages/Services.tsx";
import ServiceDetail from "./pages/ServiceDetail.tsx";
import Components from "./pages/dev/Components.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact-us" element={<ContactUs />} />

        <Route path="services">
          <Route index element={<Service />} />
          <Route path=":slug" element={<ServiceDetail />} />
        </Route>


        <Route path="/components" element={<Components />} />


      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
