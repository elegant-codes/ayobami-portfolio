"use client";

import { useState, useEffect } from "react";
import { Section } from "@/components/layout/Section";
import { SkillPill } from "@/components/ui/SkillPill";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const skillsData = [
  {
    category: "Technical Leadership",
    skills: ["Frontend Architecture", "Technical Decision-Making", "Agile/Scrum Methodologies", "Code Reviews", "Workflow Automation", "Sprint Planning & Estimation"]
  },
  {
    category: "Core Frontend",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Context API", "Redux", "Zustand", "React Native"]
  },
  {
    category: "UI & Styling",
    skills: ["HTML5", "CSS3", "SASS", "TailwindCSS", "MaterialUI", "Bootstrap", "Semantic UI CSS"]
  },
  {
    category: "Testing & Automation",
    skills: ["Jest", "React Testing Library", "Cypress", "Git", "Version Control", "Figma"]
  },
  {
    category: "Cloud Infrastructure",
    skills: ["AWS Serverless", "API Gateway", "S3", "EC2", "ECS", "EKS", "Lambda", "CodeCommit", "CodePipeline", "IAM"]
  }
];

export const SkillsMatrix = () => {
  const [activeTab, setActiveTab] = useState(skillsData[0].category);

  // Auto-cycle tabs every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((current) => {
        const currentIndex = skillsData.findIndex(d => d.category === current);
        const nextIndex = (currentIndex + 1) % skillsData.length;
        return skillsData[nextIndex].category;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [activeTab]); // Reset timer if user manually clicks a tab

  return (
    <Section className="bg-obsidian-light/30 border-y border-white/5">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="md:w-1/3">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Executive Tech Stack & Competencies</h2>
          <p className="text-slate-400 mb-8">
            A comprehensive matrix of technical skills, cloud architecture expertise, and engineering leadership methodologies.
          </p>
          <div className="flex flex-col space-y-2">
            {skillsData.map((data) => (
              <button
                key={data.category}
                onClick={() => setActiveTab(data.category)}
                className={cn(
                  "text-left px-4 py-3 rounded-lg transition-all duration-300 font-medium",
                  activeTab === data.category
                    ? "bg-electric-indigo/10 text-electric-indigo border border-electric-indigo/20"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                )}
              >
                {data.category}
              </button>
            ))}
          </div>
        </div>
        
        <div className="md:w-2/3 bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md min-h-[300px] flex items-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="w-full flex flex-wrap gap-3"
            >
              {skillsData.find(d => d.category === activeTab)?.skills.map((skill) => (
                <SkillPill key={skill} className="text-sm px-4 py-2 bg-obsidian border-white/10 text-slate-200">
                  {skill}
                </SkillPill>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
};
