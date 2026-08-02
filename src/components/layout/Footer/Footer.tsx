import "./Footer.css";

import { ChevronUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import Container from "@/components/ui/Container/Container";

import {
  navigation,
  profileData,
} from "@/data/portfolioData";

export default function Footer() {

  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <Container>

        <div className="footer__top">

          {/* Left */}

          <div className="footer__brand">

            <h2>{profileData.name}</h2>

            <p>
              Building scalable enterprise applications with
              React, Angular and TypeScript.
            </p>

          </div>

          {/* Center */}

          <nav className="footer__nav">

            {navigation.map((item) => (

              <a
                key={item.id}
                href={item.href}
              >
                {item.label}
              </a>

            ))}

          </nav>

          {/* Right */}

          <div className="footer__social">

            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={22} />
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin size={22} />
            </a>

            <a href="#home">
              <ChevronUp size={22} />
            </a>

          </div>

        </div>

        <div className="footer__bottom">

          © {year} {profileData.name}. All Rights Reserved.

        </div>

      </Container>

    </footer>
  );
}