import React from "react";
import Container from "../../Layouts/Container/Container.jsx";

import oekotex from "../../../assets/oekotex.svg";
import amfori from "../../../assets/amfori.svg";
import sedex from "../../../assets/sedex.svg";
import globalrecycled from "../../../assets/globalrecycled.svg";
import gots from "../../../assets/gots.svg";
import iso from "../../../assets/iso.svg";


const CertificateCard = ({ img, alt, width, height }) => {
  return (
    <div className="w-full max-w-[180px] h-[130px] bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-center p-6"> 
    <img src={img} alt={alt} loading="lazy" className="object-contain grayscale hover:grayscale-0 transition duration-300" style={{ width, height }} />
    </div>
  );
};

  //  Main Component

const Certificates = () => {
  return (
    <section className="bg-[#f4f5f9] py-10 md:py-15">
      <Container>

        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">

          <span className="inline-block text-sm md:text-base font-medium tracking-wider text-[#4d73b9] mb-4"> Global Compliance </span>

          <h2 className="text-3xl md:text-5xl font-semibold text-gray-900 leading-tight"> Accreditations & Certifications </h2>

          <div className="w-24 h-[2px] bg-[#4d73b9] mx-auto mt-6 mb-6"></div>

          <p className="max-w-3xl mx-auto text-gray-500 text-sm md:text-base leading-relaxed"> Certified by internationally recognized organizations to ensure quality, sustainability, ethical sourcing, compliance, and responsible manufacturing standards across our operations. </p>

        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8 place-items-center">

          <CertificateCard img={oekotex} alt="OEKO-TEX Certification Logo" width="200px" height="200px" /> 
          
          <CertificateCard img={amfori} alt="Amfori Certification Logo" width="130px" height="130px" /> 
          
          <CertificateCard img={sedex} alt="Sedex Certification Logo" width="150px" height="150px" /> 
          
          <CertificateCard img={globalrecycled} alt="Global Recycled Standard Logo" width="250px" height="250px"/>
          
          <CertificateCard img={gots} alt="GOTS Certification Logo" width="200px" height="200px" /> 
          
          <CertificateCard img={iso} alt="ISO Certification Logo" width="120px" height="120px" />
          

        </div>

      </Container>
    </section>
  );
};

export default Certificates;