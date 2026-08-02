import "./Experience.css";

import { motion } from "framer-motion";

import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Card from "@/components/ui/Card/Card";

import { experience } from "@/data/portfolioData";

import {
  staggerContainer,
  fadeItem,
} from "@/lib/animations";

export default function Experience() {
  return (
    <section
      id="experience"
      className="experience"
    >
      <Container>

        <SectionHeader
          subtitle="EXPERIENCE"
          title="Professional Journey"
          description="Building enterprise software, leading technical initiatives and delivering scalable products used by global customers."
        />

        <motion.div
          className="experience__timeline"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          {experience.map((item) => (

            <motion.div
              key={`${item.company}-${item.role}`}
              variants={fadeItem}
              className="experience__item"
            >

              <div className="experience__indicator">

                <div className="experience__dot" />

              </div>

              <Card className="experience__card">

                <div className="experience__header">

                  <div>

                    <h3>{item.role}</h3>

                    <h4>{item.company}</h4>

                  </div>

                  <span className="experience__duration">
                    {item.duration}
                  </span>

                </div>

                <ul>

                  {item.points.map((point) => (

                    <li key={point}>
                      {point}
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