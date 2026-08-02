import "./Projects.css";

import { motion } from "framer-motion";

import Container from "@/components/ui/Container/Container";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Card from "@/components/ui/Card/Card";
import Badge from "@/components/ui/Badge/Badge";

import { projects } from "@/data/portfolioData";

import {
  staggerContainer,
  fadeItem,
} from "@/lib/animations";

export default function Projects() {
  return (
    <section
      id="projects"
      className="projects"
    >
      <Container>

        <SectionHeader
          subtitle="PROJECTS"
          title="Featured Enterprise Projects"
          description="A selection of enterprise applications and platforms I've built, optimized and delivered for global customers."
        />

        <motion.div
          className="projects__grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          {projects.map((project) => (

            <motion.div
              key={project.title}
              variants={fadeItem}
            >

              <Card className="project">

                <div className="project__top">

                  <Badge>
                    Enterprise
                  </Badge>

                </div>

                <h3>
                  {project.title}
                </h3>

                <p className="project__description">
                  {project.description}
                </p>

                <div className="project__tech">

                  {project.tech.map((tech) => (

                    <Badge key={tech}>
                      {tech}
                    </Badge>

                  ))}

                </div>

                <ul>

                  {project.highlights.map((item) => (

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