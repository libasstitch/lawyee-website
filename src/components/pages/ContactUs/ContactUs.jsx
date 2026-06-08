import React, { useState } from "react";
import emailjs from "@emailjs/browser";

import { FaMapMarkerAlt, FaPhoneAlt, FaClock, FaEnvelope, FaPaperPlane } from "react-icons/fa";
import contactus from "../../../assets/contactus.svg";
import { GiFactory, GiBlackBook } from "react-icons/gi";

const ContactUs = () => {

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        subject: "",
        message: ""
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [modal, setModal] = useState({ show: false, type: "", text: "" });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
        setErrors({ ...errors, [e.target.id]: "" });
    };

    const validate = () => {
        let temp = {};

        if (!formData.name) temp.name = "Required";
        if (!formData.phone) temp.phone = "Required";
        if (!formData.email) temp.email = "Required";
        if (!formData.subject) temp.subject = "Required";
        if (!formData.message) temp.message = "Required";

        setErrors(temp);

        return Object.keys(temp).length === 0;
    };

    const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
        await emailjs.send(
            "service_7nol6xv",
            "template_28kgcte",
            {
                name: formData.name,
                phone: formData.phone,
                email: formData.email,
                subject: formData.subject,
                message: formData.message,
            },
            "NC4gz94bcFcFhtB1u"
        );

        // SHOW SUCCESS MODAL IMMEDIATELY
        setModal({
            show: true,
            type: "success",
            text: "Message sent successfully!"
        });

        // CLEAR FORM
        setFormData({
            name: "",
            phone: "",
            email: "",
            subject: "",
            message: ""
        });

    } catch (error) {
        setModal({
            show: true,
            type: "error",
            text: "Failed to send message. Please try again."
        });
    }

    setLoading(false);

    // AUTO CLOSE MODAL
    setTimeout(() => {
        setModal({ show: false, type: "", text: "" });
    }, 2000);
};

    return (
        <section className="bg-[#f2f5fb] py-10">

            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

                {/* HEADER */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Contact Us</h2>
                    <p className="mt-3 text-gray-600">We'd love to hear from you. Reach out to us anytime.</p>
                </div>

                {/* TOP CARDS (UNCHANGED) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">

                    <div className="bg-white rounded-2xl border border-gray-200 p-6 flex items-start gap-4 shadow-sm">
                        <div className="min-w-[52px] h-12 rounded-xl bg-[#eef2ff] flex items-center justify-center">
                            <FaMapMarkerAlt className="text-[#4a67d6] text-lg" />
                        </div>
                        <div>
                            <h3 className="text-base font-semibold text-gray-900 mb-1">
                                Corporate Office
                            </h3>
                            <p className="text-sm text-gray-600 leading-6">
                                House 42, Road 3/A, Dhanmondi, Dhaka 1209
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-200 p-6 flex items-start gap-4 shadow-sm">
                        <div className="min-w-[52px] h-12 rounded-xl bg-[#eef2ff] flex items-center justify-center">
                            <GiFactory size={20} className="text-[#4a67d6]" />
                        </div>
                        <div>
                            <h3 className="text-base font-semibold text-gray-900 mb-1">
                                Factory
                            </h3>
                            <p className="text-sm text-gray-600 leading-6">
                                Plot 1, Turag Housing Beribadh, Mohammadpur, Dhaka 1207
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-200 p-6 flex items-start gap-4 shadow-sm">
                        <div className="min-w-[52px] h-12 rounded-xl bg-[#eef2ff] flex items-center justify-center">
                            <FaPhoneAlt className="text-[#4a67d6] text-lg" />
                        </div>
                        <div>
                            <h3 className="text-base font-semibold text-gray-900 mb-1">
                                Contact Number
                            </h3>
                            <div className="text-sm text-gray-600 leading-6">
                                <a href="tel:01715113004">01715113004</a>
                                <br />
                                <a href="tel:01753563877">01753563877</a>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-200 p-6 flex items-start gap-4 shadow-sm">
                        <div className="min-w-[52px] h-12 rounded-xl bg-[#eef2ff] flex items-center justify-center">
                            <FaEnvelope className="text-[#4a67d6] text-lg" />
                        </div>
                        <div>
                            <h3 className="text-base font-semibold text-gray-900 mb-1">
                                Email Address
                            </h3>
                            <a href="mailto:info@lawyeeapparel.com" className="text-sm text-gray-600">
                                info@lawyeeapparel.com
                            </a>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-200 p-6 flex items-start gap-4 shadow-sm">
                        <div className="min-w-[52px] h-12 rounded-xl bg-[#eef2ff] flex items-center justify-center">
                            <FaClock className="text-[#4a67d6] text-lg" />
                        </div>
                        <div>
                            <h3 className="text-base font-semibold text-gray-900 mb-1">
                                Opening Hours
                            </h3>
                            <p className="text-sm text-gray-600 leading-6">
                                Saturday - Thursday <br /> 9:00 AM - 5:00 PM
                            </p>
                        </div>
                    </div>

                    <a href="/company-profile.pdf" target="_blank" rel="noopener noreferrer" className="bg-white rounded-2xl border border-gray-200 p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition duration-200 cursor-pointer" >
                        <div className="min-w-[52px] h-12 rounded-xl bg-[#eef2ff] flex items-center justify-center">
                            <GiBlackBook className="text-[#4a67d6] text-lg" />
                        </div>
                        <div>
                            <h3 className="text-base font-semibold text-gray-900 mb-1"> Company Profile </h3> <p className="text-sm text-gray-600 leading-6"> Download our company profile to learn more about us </p>
                        </div>
                    </a>
                </div>

                {/* FORM + IMAGE */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">

                    {/* IMAGE */}
                    
                    <div className="rounded-3xl overflow-hidden h-[520px]"> 
                        <img src={contactus} alt="contact" className="w-full h-full object-cover" /> 
                    </div>

                    {/* FORM */}
                    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-4 h-[520px] flex flex-col overflow-auto relative">

                        <h3 className="text-xl font-semibold text-gray-900 mb-4">
                            Get in touch
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-5">                           

                                {/* NAME */}
                                <div className="relative"> {errors.name && ( <span className="absolute text-white text-xs top-[-10px] left-1/2 -translate-x-1/2 bg-red-500 px-2 rounded z-10"> {errors.name} </span> )} <label htmlFor="name" className="absolute left-4 -top-2 text-xs text-gray-500 bg-white px-1 z-[1]" > Name </label> <input id="name" value={formData.name} onChange={handleChange} className={`w-full h-11 px-4 text-sm border ${errors.name ? "border-red-500" : "border-gray-300" } rounded-sm outline-none focus:border-[#4a67d6]`} /> </div>

                                {/* PHONE */}
                                <div className="relative"> {errors.phone && ( <span className="absolute text-white text-xs top-[-10px] left-1/2 -translate-x-1/2 bg-red-500 px-2 rounded z-10"> {errors.phone} </span> )} <label htmlFor="phone" className="absolute left-4 -top-2 text-xs text-gray-500 bg-white px-1 z-[1]" > Phone Number </label> <input id="phone" value={formData.phone} onChange={handleChange} className={`w-full h-11 px-4 text-sm border ${errors.phone ? "border-red-500" : "border-gray-300" } rounded-sm outline-none focus:border-[#4a67d6]`} /> </div>


                            {/* EMAIL */}
                            <div className="relative"> {errors.email && ( <span className="absolute text-white text-xs top-[-10px] left-1/2 -translate-x-1/2 bg-red-500 px-2 rounded z-10"> {errors.email} </span> )} <label htmlFor="email" className="absolute left-4 -top-2 text-xs text-gray-500 bg-white px-1 z-[1]" > Email Address </label> <input id="email" value={formData.email} onChange={handleChange} className={`w-full h-11 px-4 text-sm border ${errors.email ? "border-red-500" : "border-gray-300" } rounded-sm outline-none focus:border-[#4a67d6]`} /> </div>

                            {/* SUBJECT */}
                            <div className="relative"> {errors.subject && ( <span className="absolute text-white text-xs top-[-10px] left-1/2 -translate-x-1/2 bg-red-500 px-2 rounded z-10"> {errors.subject} </span> )} <label htmlFor="subject" className="absolute left-4 -top-2 text-xs text-gray-500 bg-white px-1 z-[1]" > Subject </label> <input id="subject" value={formData.subject} onChange={handleChange} className={`w-full h-11 px-4 text-sm border ${errors.subject ? "border-red-500" : "border-gray-300" } rounded-sm outline-none focus:border-[#4a67d6]`} /> </div>

                            {/* MESSAGE */}
                            <div className="relative"> {errors.message && ( <span className="absolute text-white text-xs top-[-10px] left-1/2 -translate-x-1/2 bg-red-500 px-2 rounded z-10"> {errors.message} </span> )} <label htmlFor="message" className="absolute left-4 -top-2 text-xs text-gray-500 bg-white px-1 z-[1]" > Your Message </label> <textarea id="message" rows="4" value={formData.message} onChange={handleChange} className={`w-full min-h-[120px] resize-y px-4 py-4 text-sm border ${errors.message ? "border-red-500" : "border-gray-300" } rounded-sm outline-none focus:border-[#4a67d6]`} /> </div>

                            {/* BUTTON */}
                            <div className="flex justify-end">
                                <button type="submit" className="inline-flex items-center gap-2 bg-[#4a67d6] hover:bg-[#3954bd] text-white text-sm font-medium px-6 h-11 rounded-xl" > {loading ? "Sending..." : "Send Message"} <FaPaperPlane /> </button>
                            </div>

                        </form>

                        {/* MODAL */}
                        {modal.show && (
                            <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 rounded-3xl">
                                <div className="bg-white p-6 rounded-xl text-center w-[280px]">
                                    <h3 className={`font-semibold ${modal.type === "success" ? "text-green-600" : "text-red-500"}`}> {modal.type === "success" ? "Success" : "Error"} </h3>
                                    <p className="text-sm text-gray-600 mt-2">{modal.text}</p>
                                    <button onClick={() => setModal({ show: false, type: "", text: "" })} className="mt-4 px-4 py-1 bg-[#4a67d6] text-white rounded-md" > OK </button>
                                </div>
                            </div>
                        )}

                    </div>
                </div>

            </div>
        </section>
    );
};

export default ContactUs;

