import { Link } from "react-router-dom";
import { FaMailBulk, FaPhoneAlt, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaWindowClose, FaSignInAlt } from "react-icons/fa";

import { TbSocial } from "react-icons/tb";
import { FaRegPaperPlane } from "react-icons/fa6";
import { GiBlackBook } from "react-icons/gi";

import Container from "../../Layouts/Container/Container.jsx";

const Topbar = ({ openMenu, setOpenMenu }) => {
  const isOpen = openMenu === "Topbar";

  return (
    <div className="sticky top-0 z-50 bg-[#f8fafd] border-b-4 border-[#3F6C8E]">
      <Container>

        {/* ================= DESKTOP HEADER ================= */}
        <div className="hidden sm:block font-primary py-2">
          <div className="flex justify-between items-center">

            {/* LEFT SIDE */}
            <div className="flex items-center text-[#202124] space-x-4">

            

              <a href="/company-profile.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-1 py-1 text-sm text-[#202124] hover:outline-1 rounded-md transition duration-200" >  <GiBlackBook className="text-sm" /> Company Profile </a>

              <div className="w-px h-6 bg-[#202124]" />

              <a href="mailto:info@libasstitchbd.com" className="flex items-center gap-2 hover:underline" > <FaMailBulk size={18} /> <span>info@LawyeeApparel.com</span> </a>

              <div className="w-px h-6 bg-[#202124]" />

              <a href="tel:+8801769501578" className="flex items-center gap-2 hover:underline" > <FaPhoneAlt size={18} /> <span>01715113004</span> </a>



              

            </div>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-3 relative">

              {/* Social Dropdown */}
              <div className="relative group">

                 <button className="flex items-center gap-2 px-1 py-1 text-sm text-[#202124] hover:outline-1 rounded-md transition duration-200" > <FaRegPaperPlane size={15} /> <span>connect</span> </button>

                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden">

                  <a href="https://www.facebook.com/BCTTI/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-sm" > <FaFacebookF /> Facebook </a> 
                  <a href="https://www.instagram.com/bctti_bd" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-sm" > <FaInstagram /> Instagram </a> 
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-sm" > <FaTwitter /> Twitter </a> 
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-sm" > <FaLinkedinIn /> LinkedIn </a> 
                  <a href="https://wa.me/8801335084215" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-sm" > <FaWhatsapp /> WhatsApp </a>

                </div>

              </div>

              <div className="w-px h-6 bg-[#202124]" />

               {/* Login */}
      <Link to="/login" className="flex items-center gap-2 px-1 py-1 text-sm text-[#202124] hover:outline-1 rounded-md transition duration-200" > Login <FaSignInAlt className="text-sm" /> </Link>

            </div>

          </div>
        </div>

        {/* ================= MOBILE HEADER ================= */}
        <div className="sm:hidden relative py-3 flex justify-between items-center text-black">

          <p className="text-sm font-semibold">BCTTI</p>

          {/* Toggle */}
          {isOpen ? (
            <FaWindowClose
              className="cursor-pointer text-xl"
              onClick={(e) => {
                e.stopPropagation();
                setOpenMenu(null);
              }}
            />
          ) : (
            <TbSocial
              className="cursor-pointer text-lg"
              onClick={(e) => {
                e.stopPropagation();
                setOpenMenu("Topbar");
              }}
            />
          )}

          {/* Popup */}
          {isOpen && (
            <div
              className="absolute right-0 top-full mt-2 w-72 bg-white text-black rounded-xl shadow-xl z-50"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="px-4 py-4 space-y-4 text-sm">

                {/* Phone */}
                <a
                  href="tel:+8801769501578"
                  className="flex items-center gap-3"
                >
                  <FaPhoneAlt />
                  <span>01769-501578</span>
                </a>

                {/* Email */}
                <a
                  href="mailto:info@bctti.com.bd"
                  className="flex items-center gap-3"
                >
                  <FaMailBulk />
                  <span>info@bctti.com.bd</span>
                </a>

                {/* Location */}
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Borak+Zahir+Tower+Panthapath+Dhaka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3"
                >
                  <FaMapMarkerAlt />
                  <span>Borak Zahir Tower, Panthapath</span>
                </a>

                {/* Company Profile */}
                <a
                  href="/company-profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-3 py-2 outline outline-1 rounded-md text-sm hover:bg-[#dbeafe] transition duration-200"
                >
                  Company Profile
                  <GiBlackBook />
                </a>

              </div>

              <div className="border-t border-gray-200" />

              {/* Social Icons */}
              <div className="flex justify-center gap-4 px-4 py-4 text-gray-700">

                <a
                  href="https://www.facebook.com/BCTTI/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 transition"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="https://www.instagram.com/bctti_bd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink-500 transition"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-500 transition"
                >
                  <FaTwitter />
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-700 transition"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="https://wa.me/8801335084215"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-500 transition"
                >
                  <FaWhatsapp />
                </a>

              </div>

            </div>
          )}

        </div>

      </Container>
    </div>
  );
};

export default Topbar;