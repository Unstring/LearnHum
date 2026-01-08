import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { colors } from '../../theme/colors';
import type { ThemeColors } from '../../types';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  themeColors: ThemeColors;
}

export default function AuthLayout({ children, title, subtitle, themeColors }: AuthLayoutProps) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: themeColors.background,
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated background elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${colors.blue.primary}30, transparent)`,
          filter: 'blur(60px)',
        }}
      />

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          position: 'absolute',
          bottom: '20%',
          left: '10%',
          width: 350,
          height: 350,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${colors.green.primary}30, transparent)`,
          filter: 'blur(80px)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          width: '100%',
          maxWidth: 500,
          background: themeColors.card,
          border: `1px solid ${themeColors.cardBorder}`,
          borderRadius: 8,
          padding: 48,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ textAlign: 'center', marginBottom: 40 }}
        >
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, color: themeColors.foreground }}>
            {title}
          </h1>
          <p style={{ color: themeColors.mutedForeground, fontSize: 16 }}>
            {subtitle}
          </p>
        </motion.div>

        {children}
      </motion.div>
    </div>
  );
}
