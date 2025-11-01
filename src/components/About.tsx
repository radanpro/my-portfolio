import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="min-h-screen flex items-center py-20 px-4">
      <div className="max-w-6xl mx-auto w-full" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-500" />
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjE3NTExNDd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Radan - Data Developer"
                className="rounded-lg w-full h-auto"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4"
          >
            <h3 className="text-gray-200">
              Passionate About Data & AI
            </h3>
            
            <p className="text-gray-400">
              I'm ABDULRAHMAN Radan, a Data Developer with a passion for transforming
              complex data into actionable insights. With expertise in AI/ML, cloud
              computing, and data visualization, I help organizations make data-driven
              decisions that matter.
            </p>

            <p className="text-gray-400">
              My journey in data science combines technical excellence with creative
              problem-solving. I specialize in building scalable data pipelines,
              implementing machine learning models, and creating compelling
              visualizations that tell meaningful stories.
            </p>

            <p className="text-gray-400">
              When I'm not coding, I'm exploring the latest advancements in AI,
              contributing to open-source projects, and sharing knowledge with the
              developer community.
            </p>

            <div className="flex gap-4 pt-4">
              <div className="text-center">
                <div className="text-cyan-400 mb-1">5+</div>
                <div className="text-gray-500">Projects</div>
              </div>
              <div className="w-px bg-gray-700" />
              <div className="text-center">
                <div className="text-cyan-400 mb-1">3+</div>
                <div className="text-gray-500">Years Experience</div>
              </div>
              <div className="w-px bg-gray-700" />
              <div className="text-center">
                <div className="text-cyan-400 mb-1">10+</div>
                <div className="text-gray-500">Technologies</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
