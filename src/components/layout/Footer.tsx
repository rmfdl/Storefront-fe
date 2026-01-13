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
    <footer className="w-full bg-[#235B63] text-white py-10 mt-12">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-xl font-semibold mb-6">Connect with Us</h2>
        <div className="flex items-center justify-center gap-6 text-2xl mb-8">
          <a
            href="https://api.whatsapp.com/send/?phone=6282324433012&text=Halo%2C+saya+ingin+bertanya+tentang+program+studyfirst&type=phone_number&app_absent=0"
            className="text-white hover:text-[#00ffbf]"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="w-20" />
          </a>

          <a
            href="https://www.instagram.com/studyfirst.id"
            className="text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faInstagram} className="w-20" />
          </a>

          <a
            href="https://www.tiktok.com/@studyfirst.id"
            className="text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faTiktok} className="w-20" />
          </a>

          <a
            href="https://www.youtube.com/@studyfirstindonesia"
            className="text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faYoutube} className="w-20" />
          </a>

          <a
            href="https://www.linkedin.com/company/studyfirst-indonesia/"
            className="text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faLinkedin} className="w-20" />
          </a>

          <a
            href="https://web.facebook.com/people/studyfirstid/100063664503570/"
            className="text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faFacebook} className="w-20" />
          </a>

        </div>
        <hr className="border-white/50 mb-4" />
        <p className="text-sm opacity-90">
          PT Ankara Gala Wisesa (Study First) - Nomor Izin Berusaha Kemenkumham: 1110230126914
        </p>
      </div>
    </footer>
  );
}
