import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ExternalLink, Github } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const projects = [
  {
    title: 'AI-Powered Analytics Platform',
    description: 'Built a comprehensive analytics platform using machine learning to predict customer behavior and optimize business strategies.',
    image: 'https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NjE4MDQ0MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Python', 'TensorFlow', 'React', 'PostgreSQL'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Real-Time Data Pipeline',
    description: 'Developed a scalable real-time data processing pipeline handling millions of events per day using Apache Kafka and Spark.',
    image: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFseXRpY3MlMjBjaGFydHN8ZW58MXx8fHwxNzYxODI4ODYyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Apache Kafka', 'Spark', 'AWS', 'Docker'],
    github: '#',
    demo: '#',
  },
  {
    title: 'ML Model Deployment System',
    description: 'Created an automated MLOps system for model training, validation, and deployment with continuous monitoring.',
    image: 'https://images.unsplash.com/photo-1655891709782-15c1303a2a25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaSUyMG1hY2hpbmUlMjBsZWFybmluZ3xlbnwxfHx8fDE3NjE4Mjg4NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['MLOps', 'Kubernetes', 'FastAPI', 'MLflow'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Cloud Data Warehouse',
    description: 'Architected and implemented a modern cloud data warehouse solution optimizing query performance and reducing costs by 40%.',
    image: 'https://images.unsplash.com/photo-1667984390553-7f439e6ae401?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYxNzI0ODk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Snowflake', 'dbt', 'Airflow', 'Python'],
    github: '#',
    demo: '#',
  },
];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="projects" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-6xl mx-auto w-full" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300 group h-full">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <a
                      href={project.github}
                      className="p-2 bg-gray-900/80 rounded-full hover:bg-cyan-500 transition-colors"
                      onClick={(e) => e.preventDefault()}
                    >
                      <Github size={20} className="text-gray-300" />
                    </a>
                    <a
                      href={project.demo}
                      className="p-2 bg-gray-900/80 rounded-full hover:bg-cyan-500 transition-colors"
                      onClick={(e) => e.preventDefault()}
                    >
                      <ExternalLink size={20} className="text-gray-300" />
                    </a>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="mb-2 text-gray-200 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="border-gray-700 text-gray-400 hover:border-cyan-500 hover:text-cyan-400 transition-colors"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
