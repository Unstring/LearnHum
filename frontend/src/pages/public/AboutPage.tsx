import { Row, Col, Statistic } from 'antd';
import { 
  TeamOutlined, TrophyOutlined, GlobalOutlined, 
  RocketOutlined, HeartOutlined, SafetyOutlined 
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { colors, getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import { useMemo } from 'react';

export default function AboutPage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const stats = [
    { value: 50000, suffix: '+', title: 'Active Students', icon: <TeamOutlined />, color: colors.blue.primary },
    { value: 1000, suffix: '+', title: 'Expert Instructors', icon: <TrophyOutlined />, color: colors.green.primary },
    { value: 150, suffix: '+', title: 'Countries', icon: <GlobalOutlined />, color: colors.yellow.primary },
    { value: 95, suffix: '%', title: 'Success Rate', icon: <RocketOutlined />, color: colors.red.primary },
  ];

  const values = [
    {
      icon: <HeartOutlined style={{ fontSize: 48, color: colors.red.primary }} />,
      title: 'Student First',
      description: 'We put our students at the center of everything we do, ensuring the best learning experience.',
    },
    {
      icon: <TrophyOutlined style={{ fontSize: 48, color: colors.yellow.primary }} />,
      title: 'Excellence',
      description: 'We strive for excellence in every course, every interaction, and every outcome.',
    },
    {
      icon: <SafetyOutlined style={{ fontSize: 48, color: colors.green.primary }} />,
      title: 'Trust & Safety',
      description: 'Your data and learning journey are protected with industry-leading security measures.',
    },
    {
      icon: <GlobalOutlined style={{ fontSize: 48, color: colors.blue.primary }} />,
      title: 'Global Community',
      description: 'Join a worldwide community of learners and experts sharing knowledge and experiences.',
    },
  ];

  return (
    <div style={{ background: themeColors.background }}>
      {/* Hero Section */}
      <div style={{ background: themeColors.muted, color: themeColors.foreground, padding: '100px 24px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', textAlign: 'center' }}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: 56, fontWeight: 800, marginBottom: 24, color: themeColors.foreground }}
          >
            About LearnHub
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 20, color: themeColors.mutedForeground, maxWidth: 800, margin: '0 auto' }}
          >
            We're on a mission to democratize education and empower millions of learners worldwide
            with the skills they need to succeed in the digital age.
          </motion.p>
        </div>
      </div>

      {/* Stats Section */}
      <div style={{ padding: '80px 24px', background: themeColors.muted }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <Row gutter={[32, 32]}>
            {stats.map((stat, index) => (
              <Col xs={12} md={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  style={{
                    textAlign: 'center',
                    padding: 32,
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                >
                  <div style={{ fontSize: 48, marginBottom: 16, color: stat.color }}>
                    {stat.icon}
                  </div>
                  <Statistic
                    value={stat.value}
                    suffix={stat.suffix}
                    valueStyle={{ fontSize: 36, fontWeight: 800, color: stat.color }}
                  />
                  <div style={{ marginTop: 8, fontSize: 14, color: themeColors.mutedForeground }}>
                    {stat.title}
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Mission Section */}
      <div style={{ padding: '100px 24px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <Row gutter={[64, 64]} align="middle">
            <Col xs={24} md={12}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 24, color: themeColors.foreground }}>
                  Our Mission
                </h2>
                <p style={{ fontSize: 18, color: themeColors.mutedForeground, lineHeight: 1.8, marginBottom: 16 }}>
                  At LearnHub, we believe that education is the key to unlocking human potential. 
                  Our mission is to make high-quality education accessible to everyone, everywhere.
                </p>
                <p style={{ fontSize: 18, color: themeColors.mutedForeground, lineHeight: 1.8 }}>
                  We partner with the world's best instructors and institutions to bring you courses 
                  that are practical, engaging, and designed to help you achieve your goals.
                </p>
              </motion.div>
            </Col>
            <Col xs={24} md={12}>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                style={{
                  height: 400,
                  background: themeColors.muted,
                  border: `1px solid ${themeColors.border}`,
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <RocketOutlined style={{ fontSize: 120, color: themeColors.mutedForeground }} />
              </motion.div>
            </Col>
          </Row>
        </div>
      </div>

      {/* Values Section */}
      <div style={{ padding: '100px 24px', background: themeColors.muted }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}>
              Our Values
            </h2>
            <p style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}>
              These core values guide everything we do and shape our culture
            </p>
          </motion.div>

          <Row gutter={[32, 32]}>
            {values.map((value, index) => (
              <Col xs={24} sm={12} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  style={{
                    padding: 40,
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                    height: '100%',
                  }}
                >
                  <div style={{ marginBottom: 24 }}>{value.icon}</div>
                  <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16, color: themeColors.foreground }}>
                    {value.title}
                  </h3>
                  <p style={{ fontSize: 16, color: themeColors.mutedForeground, lineHeight: 1.6, marginBottom: 0 }}>
                    {value.description}
                  </p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </div>
    </div>
  );
}
