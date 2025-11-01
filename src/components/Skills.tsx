import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Database, Brain, BarChart3, Cloud, Code, GitBranch } from 'lucide-react';

const skills = [
  {
    icon: Code,
    title: 'Python',
    level: 95,
    description: 'Advanced data processing, ML frameworks',
    color: 'from-yellow-500 to-blue-500',
  },
  {
    icon: Database,
    title: 'SQL & NoSQL',
    level: 90,
    description: 'PostgreSQL, MongoDB, Redis',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Brain,
    title: 'AI/ML',
    level: 85,
    description: 'TensorFlow, PyTorch, Scikit-learn',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: BarChart3,
    title: 'Data Visualization',
    level: 92,
    description: 'Tableau, Power BI, D3.js',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Cloud,
    title: 'Cloud Computing',
    level: 88,
    description: 'AWS, Azure, Google Cloud',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    icon: GitBranch,
    title: 'DevOps & MLOps',
    level: 80,
    description: 'Docker, Kubernetes, CI/CD',
    color: 'from-orange-500 to-red-500',
  },
];

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="skills" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-6xl mx-auto w-full" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300 group hover:shadow-lg hover:shadow-cyan-500/10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${skill.color} bg-opacity-10`}>
                      <Icon className="text-gray-300 group-hover:text-white transition-colors" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-200 mb-1">{skill.title}</h3>
                      <p className="text-gray-500">{skill.description}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Proficiency</span>
                      <Badge variant="outline" className="border-gray-700 text-cyan-400">
                        {skill.level}%
                      </Badge>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: index * 0.1 + 0.5, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
