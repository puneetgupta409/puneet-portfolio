import "./About.css";

import { motion } from "framer-motion";

import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Card from "@/components/ui/Card/Card";

import { about } from "@/data/portfolioData";

import { fadeItem, staggerContainer } from "@/lib/animations";

export default function About() {
  return (
    <section
      id="about"
      className="about"
    >
      <Container>

        <SectionHeader
          subtitle="ABOUT ME"
          title="Building Enterprise Solutions That Scale"
          description={about.description}
        />

        <motion.div
          className="about__grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          {about.cards.map((card) => (

            <motion.div
              key={card.title}
              variants={fadeItem}
            >

              <Card className="about__card">

                <div className="about__icon">
                  {card.icon}
                </div>

                <h3>{card.title}</h3>

                <p>{card.description}</p>

                <ul>

                  {card.items.map((item) => (

                    <li key={item}>
                      ✓ {item}
                    </li>

                  ))}

                </ul>

              </Card>

            </motion.div>

          ))}

        </motion.div>

      </Container>
    </section>
  );
}