import { motion } from 'motion/react';
import SealSureLogo from '../../../assets/logos/sealsure-logo.png';

interface LogoBadgeProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  gradient?: string;
}

/**
 * Professional logo badge component that displays company names
 * Used as placeholder for client logos and brand logos
 */
export function LogoBadge({ 
  name, 
  size = 'md', 
  gradient = 'from-blue-600 to-purple-600' 
}: LogoBadgeProps) {
  const sizeClasses = {
    sm: 'h-8 text-xs px-2',
    md: 'h-10 text-sm px-3',
    lg: 'h-12 text-base px-4',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`bg-gradient-to-r ${gradient} rounded-lg flex items-center justify-center font-semibold text-white shadow-lg ${sizeClasses[size]}`}
    >
      {name}
    </motion.div>
  );
}

interface BrandLogoProps {
  name?: string;
  size?: 'sm' | 'md' | 'lg';
  showName?: boolean;
  logoUrl?: string;
}

/**
 * SealSure brand logo component
 */
export function BrandLogo({ 
  name = 'SealSure',
  size = 'md',
  showName = true,
  logoUrl
}: BrandLogoProps) {
  const sizeClasses = {
    sm: 'h-10',
    md: 'h-14',
    lg: 'h-[140px] lg:h-[180px]',
  };

  const containerClasses = {
    sm: 'gap-2',
    md: 'gap-3',
    lg: 'gap-3',
  };

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-[6.25rem]',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className={`flex items-center leading-none ${containerClasses[size]} cursor-pointer`}
    >
      <div className={`${sizeClasses[size]} flex items-center justify-center flex-shrink-0`}>
        <img 
          src={logoUrl || SealSureLogo}
          alt={name}
          className="h-full w-auto object-contain drop-shadow-lg"
          loading="eager"
          decoding="async"
        />
      </div>
      {showName && (
        <span className={`font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent whitespace-nowrap ${textSizeClasses[size]}`}>
          {name}
        </span>
      )}
    </motion.div>
  );
}

/**
 * Client logo grid component with auto-scroll animation
 */
export function ClientLogosGrid({ 
  logos 
}: { 
  logos: Array<{ name: string; logoUrl?: string }> 
}) {
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="relative w-full overflow-hidden py-4 lg:py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-blue-50 via-blue-50/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-purple-50 via-purple-50/80 to-transparent" />

      <motion.div
        className="flex w-max items-center"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 40,
          ease: 'linear',
          repeat: Infinity,
        }}
        whileHover={{ animationPlayState: 'paused' }}
        style={{ willChange: 'transform' }}
      >
        {duplicatedLogos.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex min-w-[190px] flex-shrink-0 items-center justify-center px-4 md:min-w-[220px] md:px-5"
          >
            {logo.logoUrl ? (
              <img 
                src={logo.logoUrl}
                alt={logo.name}
                className="h-12 w-auto object-contain drop-shadow-lg md:h-16"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="flex h-12 w-full items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2 font-semibold text-white shadow-lg md:h-16">
                <span className="text-center text-sm md:text-base">{logo.name}</span>
              </div>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
