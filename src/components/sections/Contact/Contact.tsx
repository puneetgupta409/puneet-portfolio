import "./Contact.css";

import { motion } from "framer-motion";

import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Card from "@/components/ui/Card/Card";
import Button from "@/components/ui/Button/Button";

import { profileData } from "@/data/portfolioData";

import {
  staggerContainer,
  fadeItem,
} from "@/lib/animations";

export default function Contact() {
  return (
    <section
      id="contact"
      className="contact"
    >
      <Container>

        <SectionHeader
          subtitle="CONTACT"
          title="Let's Build Something Amazing Together"
          description="I'm always interested in discussing frontend engineering, enterprise architecture, React, Angular and exciting software opportunities."
        />

        <motion.div
          className="contact__grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          {/* LEFT */}

          <motion.div variants={fadeItem}>

            <Card className="contact__info">

              <h3>Get In Touch</h3>

              <p>
                Feel free to reach out if you'd like to discuss a project,
                collaborate or simply connect.
              </p>

              {/* Phone */}

              <div className="contact__item">

                <Phone size={20} />

                <a href="tel:+919459359876">
                  +91 9459359876
                </a>

              </div>

              {/* Email */}

              <div className="contact__item">

                <Mail size={20} />

                <a href={`mailto:${profileData.email}`}>
                  {profileData.email}
                </a>

              </div>

              {/* Location */}

              <div className="contact__item">

                <MapPin size={20} />

                <span>{profileData.location}</span>

              </div>

              {/* Social */}

              <div className="contact__social">

                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub size={22} />
                </a>

                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={22} />
                </a>

              </div>

            </Card>

          </motion.div>

          {/* RIGHT */}

          <motion.div variants={fadeItem}>

            <Card className="contact__cta">

              <h3>
                Looking for a Senior Software Engineer?
              </h3>

              <p>
                I specialize in building scalable enterprise applications
                using React, Angular and TypeScript with a strong focus on
                performance, maintainability and user experience.
              </p>

              <Button
                as="a"
                href="mailto:puneetgupta409@gmail.com"
              >
                Let's Connect
              </Button>

            </Card>

          </motion.div>

        </motion.div>

      </Container>
    </section>
  );
}