import { Card, Statistic } from 'antd';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import type { ThemeColors } from '../../types';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: ReactNode;
  color: string;
  suffix?: string;
  prefix?: string;
  index?: number;
  themeColors: ThemeColors;
}

export default function StatsCard({
  title,
  value,
  icon,
  color,
  suffix,
  prefix,
  index = 0,
  themeColors,
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
    >
      <Card
        style={{
          background: themeColors.card,
          borderColor: themeColors.cardBorder,
          borderRadius: 8,
          borderLeft: `4px solid ${color}`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Statistic
              title={<span style={{ color: themeColors.mutedForeground }}>{title}</span>}
              value={value}
              suffix={suffix}
              prefix={prefix}
              valueStyle={{ color: themeColors.foreground, fontSize: 28, fontWeight: 700 }}
            />
          </div>
          <div
            style={{
              fontSize: 40,
              color,
              opacity: 0.8,
            }}
          >
            {icon}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
