import { motion } from 'framer-motion';
import { Droplet } from 'lucide-react';

const WaterGlass = ({ fillPercentage = 70, quality = 'good' }) => {
  const getColor = () => {
    if (quality === 'good') return 'from-blue-400 to-cyan-400';
    if (quality === 'moderate') return 'from-yellow-400 to-orange-400';
    return 'from-red-400 to-pink-400';
  };

  return (
    <div className="relative w-32 h-48 mx-auto">
      {/* Glass Container */}
      <div className="absolute inset-0 border-4 border-white/30 rounded-b-3xl rounded-t-lg backdrop-blur-sm">
        {/* Water */}
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: `${fillPercentage}%` }}
          transition={{ duration: 2, ease: "easeOut" }}
          className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${getColor()} rounded-b-3xl overflow-hidden`}
        >
          {/* Wave Effect */}
          <motion.div
            animate={{
              x: ['-100%', '0%'],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
              ease: "linear"
            }}
            className="absolute top-0 left-0 w-[200%] h-8"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.3) 0%, transparent 70%)',
            }}
          />
          
          {/* Bubbles */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -200],
                opacity: [0, 1, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 3 + i,
                delay: i * 0.5,
                ease: "easeOut"
              }}
              className="absolute w-2 h-2 bg-white/40 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                bottom: 0,
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Droplet Icon */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute -top-8 left-1/2 transform -translate-x-1/2"
      >
        <Droplet className="w-6 h-6 text-blue-400" fill="currentColor" />
      </motion.div>

      {/* Percentage Label */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <div className="text-2xl font-bold">{fillPercentage}%</div>
        <div className="text-xs text-gray-400">{quality}</div>
      </div>
    </div>
  );
};

export default WaterGlass;
