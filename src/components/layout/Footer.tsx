import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWhatsapp,
  faInstagram,
  faTiktok,
  faYoutube,
  faLinkedin,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <footer className="w-full bg-[#235B63] text-white py-6 sm:py-10 mt-12">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Connect with Us</h2>
        <div className="flex items-center justify-center gap-4 sm:gap-6 text-xl sm:text-2xl mb-6 sm:mb-8 flex-wrap">
          <a
            href="https://api.whatsapp.com/send/?phone=6282324433012&text=Halo%2C+saya+ingin+bertanya+tentang+program+studyfirst&type=phone_number&app_absent=0"
            className="text-white hover:text-[#00ffbf] transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="w-6 sm:w-8 md:w-10 lg:w-12" />  
          </a>

          <a
            href="https://www.instagram.com/studyfirst.id"
            className="text-white hover:text-[#E4405F] transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faInstagram} className="w-6 sm:w-8 md:w-10 lg:w-12" />
          </a>

          <a
            href="https://www.tiktok.com/@studyfirst.id"
            className="text-white hover:text-[#FF0050] transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faTiktok} className="w-6 sm:w-8 md:w-10 lg:w-12" />
          </a>

          <a
            href="https://www.youtube.com/@studyfirstindonesia"
            className="text-white hover:text-[#FF0000] transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faYoutube} className="w-6 sm:w-8 md:w-10 lg:w-12" />
          </a>

          <a
            href="https://www.linkedin.com/company/studyfirst-indonesia/"
            className="text-white hover:text-[#0077B5] transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faLinkedin} className="w-6 sm:w-8 md:w-10 lg:w-12" />
          </a>

          <a
            href="https://web.facebook.com/people/studyfirstid/100063664503570/"
            className="text-white hover:text-[#1877F2] transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faFacebook} className="w-6 sm:w-8 md:w-10 lg:w-12" />
          </a>
        </div>
        <hr className="border-white/50 mb-4" />
        <p className="text-xs sm:text-sm opacity-90 px-2">
          PT Ankara Gala Wisesa (Study First) - Nomor Izin Berusaha Kemenkumham: 1110230126914
        </p>
      </div>
    </footer>
  );
}