import React from "react";
import Container from "../../Layouts/Container/Container.jsx";
import { FaArrowAltCircleRight } from "react-icons/fa";

import globalmap from "../../../assets/globalmap.svg";
import importexport from "../../../assets/importexport.svg";

const ImportExport = () => {
    return (
        <div className="py-4 bg-[#f2f5fb]">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {/* Global Map */}
                    <div className="relative h-[250px] rounded-lg overflow-hidden bg-[#01012c]">
                        <img src={globalmap} alt="Global Market" className="w-full h-full object-fill" />

                        <div className="absolute inset-0 bg-black/30 p-4">

                            <div className="absolute top-4 left-4">
                                <button className="flex items-center gap-1 border border-white text-white px-2 py-1 text-xs rounded hover:bg-white hover:text-black transition"> Learn More <FaArrowAltCircleRight className="text-xs" /> </button>
                            </div>

                        </div>
                    </div>

                    {/* Import Export */}
                    <div className="relative h-[250px] rounded-lg overflow-hidden">
                        <img src={importexport} alt="Import Export" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/30 p-4">
                            <div className="flex items-start justify-between">
                                {/* Top Left Text */}
                                <div> <h3 className="text-white text-sm font-semibold"> Global Apparel Export </h3> <p className="text-gray-200 text-xs"> Supplying quality garments worldwide </p>
                                </div>
                                {/* Top Right Button */}
                                <button className="flex items-center gap-1 border border-white text-white px-2 py-1 text-xs rounded hover:bg-white hover:text-black transition"> Learn More <FaArrowAltCircleRight className="text-xs" /> </button>
                            </div>
                        </div>
                    </div>

                </div>
            </Container>
        </div>
    );
};

export default ImportExport;