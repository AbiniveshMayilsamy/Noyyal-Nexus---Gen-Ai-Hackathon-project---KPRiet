import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Target, Zap, Shield, Award, Heart } from 'lucide-react';

const ScrollSection = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px", amount: 0.3 });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 100, scale: 0.95 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
};

const About = () => {
  const features = [
    {
      icon: Target,
      title: 'Predictive Analytics',
      description: 'AI-powered LSTM models predict outbreaks 9 days in advance with 87% confidence',
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: Zap,
      title: 'Real-Time Monitoring',
      description: '24/7 surveillance across 15 wards with instant alerts for high-risk zones',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: Shield,
      title: 'Data Fusion',
      description: 'Combines health records, water quality, and environmental data for accuracy',
      color: 'from-teal-600 to-cyan-600'
    },
    {
      icon: Heart,
      title: 'Lives Saved',
      description: 'Proactive intervention prevents outbreaks before they spread',
      color: 'from-cyan-600 to-teal-600'
    }
  ];

  const team = [
    { name: 'AI & ML Team', role: 'LSTM Model Development', icon: Zap },
    { name: 'Frontend Team', role: 'React & UI/UX Design', icon: Users },
    { name: 'Data Team', role: 'Data Fusion & Analysis', icon: Target },
    { name: 'Health Team', role: 'Domain Expertise', icon: Heart }
  ];

  return (
    <div className="space-y-16 pb-12 relative z-10">
      {/* Hero */}
      <ScrollSection>
        <div className="text-center">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="inline-block mb-6"
          >
            <Award className="w-20 h-20 text-teal-600" />
          </motion.div>
          <h1 className="text-6xl font-black mb-6 bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
            About Our Project
          </h1>
          <p className="text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            A revolutionary AI-powered health surveillance system designed to predict and prevent water-borne disease outbreaks in Coimbatore District
          </p>
        </div>
      </ScrollSection>

      {/* Mission */}
      <ScrollSection delay={0.1}>
        <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-12 rounded-3xl text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Mission</h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            To transform public health from <span className="font-bold text-red-600">reactive</span> to <span className="font-bold text-green-600">proactive</span> by leveraging artificial intelligence and data fusion to predict disease outbreaks before they happen, protecting 600,000+ citizens across Coimbatore District.
          </p>
        </div>
      </ScrollSection>

      {/* Features */}
      <ScrollSection delay={0.2}>
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-8 rounded-3xl hover:shadow-2xl transition-all"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-700 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </ScrollSection>

      {/* Team */}
      <ScrollSection delay={0.3}>
        <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-12 rounded-3xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="text-center p-6 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl border border-teal-100"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
                  <member.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sm text-gray-600">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSection>

      {/* College */}
      <ScrollSection delay={0.4}>
        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 p-12 rounded-3xl shadow-xl text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Sri Eshwar College of Engineering</h2>
          <p className="text-xl mb-6">Coimbatore</p>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed">
            Developed by CSE & IT students as part of a hackathon initiative to address real-world public health challenges through innovative technology solutions.
          </p>
        </div>
      </ScrollSection>
    </div>
  );
};

export default About;
