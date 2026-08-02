import "./Certifications.css";

import { motion } from "framer-motion";

import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Card from "@/components/ui/Card/Card";

import { certifications } from "@/data/portfolioData";

import {
  staggerContainer,
  fadeItem,
} from "@/lib/animations";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="certifications"
    >
      <Container>

        <SectionHeader
          subtitle="CERTIFICATIONS"
          title="Continuous Learning"
          description="I believe continuous learning is essential to stay updated with modern frontend technologies and software engineering best practices."
        />

        <motion.div
          className="certifications__grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          {certifications.map((certificate) => (

            <motion.div
              key={certificate.title}
              variants={fadeItem}
            >

              <Card className="certificate">

                <div className="certificate__icon">
                  🎓
                </div>

                <h3>{certificate.title}</h3>

                <p>{certificate.provider}</p>

                <span>{certificate.year}</span>

              </Card>

            </motion.div>

          ))}

        </motion.div>

      </Container>
    </section>
  );
}