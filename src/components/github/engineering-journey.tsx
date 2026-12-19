"use client";

import { DATA } from "@/data/resume";
import { motion } from "motion/react";
import { CheckCircle2, GitCommit, Globe } from "lucide-react";

const journeySteps = [
    ...[...DATA.work].reverse().map(work => ({
        title: `${work.title} — ${work.company}`,
        description: work.description,
        icon: <Globe className="w-5 h-5 text-indigo-500" />,
        date: `${work.start} – ${work.end}`,
    })),
    ...DATA.achievements.map(award => ({
        title: award.title,
        description: `${award.issuer}. ${award.description}`,
        icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
        date: award.date,
    })),
    ...DATA.projects.filter(project => project.title === "Alien Protocol" || project.title === "Toss Backend").map(project => ({
        title: project.title,
        description: project.description,
        icon: <GitCommit className="w-5 h-5 text-pink-500" />,
        date: project.dates,
    })),
];

export function EngineeringJourney() {
    return (
        <section id="timeline" className="flex flex-col gap-12 py-12">
            <div className="flex flex-col gap-4 text-center items-center">
                <h2 className="text-3xl font-bold tracking-tight">Engineering Journey</h2>
                <p className="text-muted-foreground max-w-xl">
                    Every repository represents a learning milestone. Here is the story of my core development focus over time.
                </p>
            </div>

            <div className="relative max-w-3xl mx-auto w-full">
                {/* Vertical Line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

                <div className="flex flex-col gap-12 relative z-10">
                    {journeySteps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`flex flex-col md:flex-row items-start md:items-center gap-6 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                        >
                            {/* Content Side */}
                            <div className={`flex-1 flex flex-col gap-2 w-full pl-12 md:pl-0 ${index % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{step.date}</span>
                                <h3 className="text-lg font-semibold">{step.title}</h3>
                                <p className="text-sm text-muted-foreground">{step.description}</p>
                            </div>

                            {/* Node */}
                            <div className="absolute left-4 md:relative md:left-auto flex items-center justify-center w-8 h-8 rounded-full bg-background border border-border shadow-sm -translate-x-1/2 md:translate-x-0 z-10">
                                {step.icon}
                            </div>

                            {/* Empty Space for alignment */}
                            <div className="hidden md:block flex-1" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
