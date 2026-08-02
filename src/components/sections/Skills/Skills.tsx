import "./Skills.css";

import { motion } from "framer-motion";

import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Card from "@/components/ui/Card/Card";
import Badge from "@/components/ui/Badge/Badge";

import { skills } from "@/data/portfolioData";

import {
  staggerContainer,
  fadeItem,
} from "@/lib/animations";

export default function Skills() {
  return (
    <section
      id="skills"
      className="skills"
    >
      <Container>

        <SectionHeader
          subtitle="SKILLS"
          title="Technologies I Work With"
          description="A combination of frontend expertise, backend fundamentals, cloud technologies and modern development tools used to build scalable enterprise applications."
        />

        <motion.div
          className="skills__grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          {skills.map((category) => (

            <motion.div
              key={category.category}
              variants={fadeItem}
            >

              <Card className="skill">

                <h3>{category.category}</h3>

                <div className="skill__badges">

                  {category.items.map((item) => (

                    <Badge key={item}>
                      {item}
                    </Badge>

                  ))}

                </div>

              </Card>

            </motion.div>

          ))}

        </motion.div>

      </Container>
    </section>
  );
}