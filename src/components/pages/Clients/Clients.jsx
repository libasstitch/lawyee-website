import React from "react";
import Container from "../../Layouts/Container/Container.jsx";

/* ------------------------------------------
   Client Logos
------------------------------------------ */

import dhl from "../../../assets/dhl.svg";
import lotto from "../../../assets/lotto.svg";
import kowa from "../../../assets/kowa.svg";
import nebulus from "../../../assets/nebulus.svg";
import secisa from "../../../assets/secisa.svg";
import worko from "../../../assets/worko.svg";
import etos from "../../../assets/etos.svg";
import little from "../../../assets/little.svg";
import paragon from "../../../assets/paragon.svg";
import tandt from "../../../assets/tandt.svg";

// import client4 from "../../../assets/client4.svg";
// import client5 from "../../../assets/client5.svg";
// import client6 from "../../../assets/client6.svg";

/* ------------------------------------------
   Reusable Client Card Component
------------------------------------------ */

const ClientCard = ({ img, alt, logoClass = "" }) => {
  return (
    <div className="w-full max-w-[180px] h-[120px] bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex items-center justify-center p-6">
      
      <img src={img} alt={alt} loading="lazy" className={`object-contain max-w-[130px] max-h-[60px] grayscale hover:grayscale-0 transition duration-300 ${logoClass}`} />

    </div>
  );
};

/* ------------------------------------------
   Main Component
------------------------------------------ */

const Clients = () => {
  return (
    <section className="bg-[#f4f5f9] py-10 md:py-15">
      <Container>

        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">

          <span className="inline-block text-sm md:text-base font-medium tracking-wider text-[#4d73b9] mb-4">
            Trusted Partnerships
          </span>

          <h2 className="text-3xl md:text-5xl font-semibold text-gray-900 leading-tight">
            Our Clients
          </h2>

          <div className="w-24 h-[2px] bg-[#4d73b9] mx-auto mt-6 mb-6"></div>

          <p className="max-w-3xl mx-auto text-gray-500 text-sm md:text-base leading-relaxed">
            We proudly collaborate with globally recognized brands and partners,
            delivering quality manufacturing solutions with consistency,
            compliance, and reliability.
          </p>

        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8 place-items-center">

          <ClientCard img={dhl} alt="Client Brand Logo" /> 
          <ClientCard img={lotto} alt="Client Brand Logo" /> 
          <ClientCard img={kowa} alt="Client Brand Logo" /> 
          <ClientCard img={nebulus} alt="Client Brand Logo" />
          <ClientCard img={secisa} alt="Client Brand Logo" />
          <ClientCard img={worko} alt="Client Brand Logo" />
          <ClientCard img={etos} alt="Client Brand Logo" />
          <ClientCard img={paragon } alt="Client Brand Logo" />
          <ClientCard img={little} alt="Client Brand Logo" />
          <ClientCard img={tandt} alt="Client Brand Logo" />
          
          {/* <ClientCard img={client4} alt="Client Brand Logo" /> 
          <ClientCard img={client5} alt="Client Brand Logo" /> 
          <ClientCard img={client6} alt="Client Brand Logo" /> */}

        </div>

      </Container>
    </section>
  );
};

export default Clients;