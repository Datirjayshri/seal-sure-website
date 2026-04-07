import React from 'react';
import { motion } from 'motion/react';
import Tilt from 'react-parallax-tilt';
import { LucideIcon } from 'lucide-react';

interface AnimatedCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
  index?: number;
}

export function FeatureCard({ icon: Icon, title, description, gradient, index = 0 }: AnimatedCardProps) {
  return (
    <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={300}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        viewport={{ once: true, margin: '-50px' }}
        className="relative group h-full"
      >
        <div className={`absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300 group-hover:duration-200`}></div>

        <div className="relative px-8 py-8 bg-white dark:bg-slate-950 rounded-2xl leading-none flex flex-col space-y-6 h-full">
          <motion.div
            whileHover={{ scale: 1.2, rotate: 10 }}
            className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}
          >
            <Icon className="w-7 h-7 text-white" />
          </motion.div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r transition duration-300">
              {title}
            </h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-300 transition">
              {description}
            </p>
          </div>

          <motion.div
            className="h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
          />
        </div>
      </motion.div>
    </Tilt>
  );
}

export function StatCard({
  value,
  label,
  icon: Icon,
  gradient,
}: {
  value: string;
  label: string;
  icon: LucideIcon;
  gradient: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      className="relative group"
    >
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-300`}></div>

      <div className="relative bg-white dark:bg-slate-950 rounded-2xl p-8 flex flex-col items-center justify-center space-y-4 text-center">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}
        >
          <Icon className="w-6 h-6 text-white" />
        </motion.div>

        <div>
          <div className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
            {value}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{label}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function GlassCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className={`relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function GradientButton({
  children,
  href,
  external = false,
  gradient = 'from-blue-600 to-purple-600',
  onClick,
}: {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  gradient?: string;
  onClick?: () => void;
}) {
  const content = (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative px-8 py-3 rounded-lg font-semibold text-white bg-gradient-to-r ${gradient} shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 translate-x-full group-hover:translate-x-0 transition-all duration-500" />
      <span className="relative">{children}</span>
    </motion.button>
  );

  if (href) {
    return (
      <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
        {content}
      </a>
    );
  }

  return content;
}

export function AnimatedBadge({ text, icon: Icon }: { text: string; icon?: LucideIcon }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50 dark:from-blue-950/30 dark:to-purple-950/30"
    >
      {Icon && <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
      <span className="text-sm font-medium text-blue-700 dark:text-blue-300">{text}</span>
    </motion.div>
  );
}

export function BorderBeam({
  className = '',
  size = 200,
  duration = 15,
  delay = 0,
  colorFrom = 'from-blue-500',
  colorTo = 'to-purple-500',
}: {
  className?: string;
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
}) {
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      <motion.div
        className={`absolute w-${size} h-${size} bg-gradient-to-r ${colorFrom} ${colorTo} rounded-full blur-3xl opacity-20`}
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        }}
      />
    </div>
  );
}
