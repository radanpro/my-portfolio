import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: 'Senior Data Developer',
    company: 'Tech Innovations Inc.',
    period: '2023 - Present',
    description: 'Leading data infrastructure projects and implementing ML solutions that improved decision-making processes by 45%.',
    achievements: [
      'Built scalable data pipelines processing 10M+ records daily',
      'Developed ML models improving prediction accuracy by 30%',
      'Mentored junior developers in best practices',
    ],
  },
  {
    type: 'work',
    title: 'Data Analyst',
    company: 'Analytics Solutions Ltd.',
    period: '2021 - 2023',
    description: 'Designed and maintained data visualization dashboards and performed advanced analytics for business stakeholders.',
    achievements: [
      'Created interactive dashboards using Tableau and Power BI',
      'Automated reporting processes saving 20 hours/week',
      'Conducted A/B testing and statistical analysis',
    ],
  },
  {
    type: 'education',
    title: 'M.Sc. Data Science',
    company: 'University of Technology',
    period: '2019 - 2021',
    description: 'Specialized in Machine Learning and Big Data Analytics with distinction.',
    achievements: [
      'Published research on deep learning applications',
      'GPA: 3.9/4.0',
      'Teaching Assistant for Advanced Statistics',
    ],
  },
  {
    type: 'work',
    title: 'Junior Data Developer',
    company: 'StartUp Ventures',
    period: '2018 - 2019',
    description: 'Developed data collection and processing systems for early-stage products.',
    achievements: [
      'Built ETL pipelines using Python and SQL',
      'Implemented data quality monitoring systems',
      'Collaborated with cross-functional teams',
    ],
  },
];

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="experience" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-4xl mx-auto w-full" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-600 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              const Icon = exp.type === 'work' ? Briefcase : GraduationCap;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col md:gap-8`}
                >
                  {/* Content */}
                  <div className={`w-full md:w-5/12 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-all duration-300 group hover:shadow-lg hover:shadow-cyan-500/10">
                      <div className="flex items-center gap-2 mb-2 justify-start md:justify-start">
                        <span className="text-cyan-400">{exp.period}</span>
                      </div>
                      <h3 className="text-gray-200 mb-1">{exp.title}</h3>
                      <h4 className="text-gray-400 mb-3">{exp.company}</h4>
                      <p className="text-gray-500 mb-4">{exp.description}</p>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="text-gray-400 flex items-start gap-2">
                            <span className="text-cyan-500 mt-1.5 shrink-0">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="absolute left-0 md:left-1/2 w-12 h-12 transform md:-translate-x-1/2 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/50 group-hover:shadow-cyan-500/70 transition-shadow">
                      <Icon className="text-white" size={20} />
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block w-5/12" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
