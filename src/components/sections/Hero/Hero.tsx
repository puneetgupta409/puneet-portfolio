import "./Hero.css";

import { motion } from "framer-motion";

import profile from "@/assets/images/profile.png";
import resume from "@/assets/resume/Puneet_Gupta_Senior_Frontend_Engineer_Resume.pdf";
import Container from "@/components/ui/Container/Container";
import Button from "@/components/ui/Button/Button";
import Card from "@/components/ui/Card/Card";
import Badge from "@/components/ui/Badge/Badge";
import Counter from "@/components/ui/Counter/Counter";

import {
    profileData,
    hero,
    heroStats,
} from "@/data/portfolioData";

import {
    staggerContainer,
    fadeItem,
    fadeLeft,
} from "@/lib/animations";

export default function Hero() {
    return (
        <section
            id="home"
            className="hero"
        >
            <Container>

                <div className="hero__container">

                    {/* LEFT */}

                    <motion.div
                        className="hero__content"
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                    >

                        <motion.div variants={fadeItem}>
                            <Badge>{hero.greeting}</Badge>
                        </motion.div>

                        <motion.h1
                            variants={fadeItem}
                            className="hero__title"
                        >
                            {profileData.name}
                        </motion.h1>

                        <motion.h2
                            variants={fadeItem}
                            className="hero__role"
                        >
                            {profileData.role}
                        </motion.h2>

                        <motion.p
                            variants={fadeItem}
                            className="hero__description"
                        >
                            {profileData.tagline}
                        </motion.p>

                        <motion.div
                            variants={fadeItem}
                            className="hero__highlights"
                        >

                            {hero.highlights.map((item) => (

                                <div
                                    key={item}
                                    className="hero__highlight"
                                >

                                    <span>✔</span>

                                    <p>{item}</p>

                                </div>

                            ))}

                        </motion.div>

                        <motion.div
                            variants={fadeItem}
                            className="hero__buttons"
                        >

                            <Button
                                as="a"
                                href={resume}
                                download="Puneet_Gupta_Senior_Frontend_Engineer_Resume.pdf"
                            >
                                Download Resume
                            </Button>

                            <Button
                                as="a"
                                href="#contact"
                                variant="secondary"
                            >
                                Contact Me
                            </Button>

                        </motion.div>

                    </motion.div>

                    {/* RIGHT */}

                    <motion.div
                        className="hero__right"
                        variants={fadeLeft}
                        initial="hidden"
                        animate="visible"
                    >

                        <div className="hero__image">

                            <img
                                src={profile}
                                alt={profileData.name}
                            />

                        </div>

                        <div className="hero__stats">

                            {heroStats.map((item) => (

                                <Card
                                    key={item.label}
                                    className="hero__stat"
                                >

                                    <h3>

                                        <Counter
                                            end={item.value}
                                            decimals={item.decimals ?? 0}
                                            suffix={item.suffix ?? ""}
                                        />

                                    </h3>

                                    <p>{item.label}</p>

                                </Card>

                            ))}

                        </div>

                    </motion.div>

                </div>

            </Container>
        </section>
    );
}