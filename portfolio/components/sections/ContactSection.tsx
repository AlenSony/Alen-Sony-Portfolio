import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { MdMail } from "react-icons/md";

export default function ContactSection() {
  return (
    <section id="contact" className="chapter">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>Have a project in mind or a question about my work?</p>
        <a className="action" href="mailto:alensonythottathil2005@gmail.com">
          <MdMail /> Say hello
        </a>
        <p className="address">alensonythottathil2005@gmail.com</p>
        <footer>
          <div className="social">
            <a href="https://github.com/AlenSony" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/alen-sony-71438732b/" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://x.com/alensony05" aria-label="X / Twitter"><FaTwitter /></a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=alensonythottathil2005@gmail.com" aria-label="Gmail"><MdMail /></a>
          </div>
          <span>© {new Date().getFullYear()} Alen Sony</span>
          <a href="#home">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
