import { useMemo } from 'react';
import { Row, Col, Card, Button, Statistic } from 'antd';
import {
  RocketOutlined,
  TeamOutlined,
  SafetyOutlined,
  ThunderboltOutlined,
  CheckCircleOutlined,
  BarChartOutlined,
  ApiOutlined,
  CloudServerOutlined,
  CustomerServiceOutlined,
  TrophyOutlined,
  GlobalOutlined,
  LockOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { colors, getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

export default function EnterprisePage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const stats = [
    { value: 500, suffix: '+', title: 'Enterprise Clients', color: colors.blue.primary },
    { value: 100000, suffix: '+', title: 'Active Learners', color: colors.green.primary },
    { value: 95, suffix: '%', title: 'Completion Rate', color: colors.yellow.primary },
    { value: 24, suffix: '/7', title: 'Support Available', color: colors.red.primary },
  ];

  const features = [
    {
      icon: <TeamOutlined style={{ fontSize: 40, color: colors.blue.primary }} />,
      title: 'Unlimited Seats',
      description: 'Scale your learning program with unlimited user licenses and no per-seat pricing.',
    },
    {
      icon: <ApiOutlined style={{ fontSize: 40, color: colors.green.primary }} />,
      title: 'SSO & API Integration',
      description: 'Seamlessly integrate with your existing tools via SAML SSO, SCIM, and REST APIs.',
    },
    {
      icon: <BarChartOutlined style={{ fontSize: 40, color: colors.yellow.primary }} />,
      title: 'Advanced Analytics',
      description: 'Track progress, measure ROI, and gain insights with comprehensive reporting dashboards.',
    },
    {
      icon: <SafetyOutlined style={{ fontSize: 40, color: colors.red.primary }} />,
      title: 'Enterprise Security',
      description: 'SOC 2 Type II, GDPR compliant with advanced security features and data controls.',
    },
    {
      icon: <CustomerServiceOutlined style={{ fontSize: 40, color: colors.blue.primary }} />,
      title: 'Dedicated Support',
      description: '24/7 priority support with a dedicated customer success manager for your team.',
    },
    {
      icon: <CloudServerOutlined style={{ fontSize: 40, color: colors.green.primary }} />,
      title: 'Custom Deployment',
      description: 'Choose between cloud, on-premise, or hybrid deployment options.',
    },
  ];

  const benefits = [
    'Custom content creation and curation',
    'White-label branding options',
    'Advanced user management and permissions',
    'Custom learning paths and certifications',
    'Integration with LMS and HR systems',
    'Bulk user provisioning and management',
    'Custom reporting and data exports',
    'Dedicated account manager',
    'Priority feature requests',
    'SLA guarantees',
    'Training and onboarding support',
    'Regular business reviews',
  ];

  const useCases = [
    {
      icon: <RocketOutlined style={{ fontSize: 48, color: colors.blue.primary }} />,
      title: 'Employee Onboarding',
      description: 'Accelerate new hire training with structured learning paths and automated workflows.',
    },
    {
      icon: <TrophyOutlined style={{ fontSize: 48, color: colors.green.primary }} />,
      title: 'Skills Development',
      description: 'Upskill your workforce with curated courses aligned to your business objectives.',
    },
    {
      icon: <GlobalOutlined style={{ fontSize: 48, color: colors.yellow.primary }} />,
      title: 'Compliance Training',
      description: 'Ensure regulatory compliance with mandatory training and automated tracking.',
    },
    {
      icon: <ThunderboltOutlined style={{ fontSize: 48, color: colors.red.primary }} />,
      title: 'Leadership Development',
      description: 'Build your leadership pipeline with executive coaching and management training.',
    },
  ];

  const testimonials = [
    {
      company: 'TechCorp Inc.',
      logo: <TeamOutlined style={{ fontSize: 48, color: colors.blue.primary }} />,
      quote: 'LearnHub transformed our training program. We saw a 40% increase in employee engagement and a 25% reduction in onboarding time.',
      author: 'Sarah Johnson',
      role: 'VP of Learning & Development',
    },
    {
      company: 'Global Finance',
      logo: <LockOutlined style={{ fontSize: 48, color: colors.green.primary }} />,
      quote: 'The security features and compliance certifications gave us confidence to roll out LearnHub across our entire organization.',
      author: 'Michael Chen',
      role: 'Chief Information Officer',
    },
  ];

  return (
    <div style={{ background: themeColors.background }}>
      {/* Hero Section */}
      <div
        style={{
          background: themeColors.muted,
          color: themeColors.foreground,
          padding: '120px 24px',
        }}
      >
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <Row gutter={[64, 64]} align="middle">
            <Col xs={24} lg={12}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 style={{ fontSize: 56, fontWeight: 800, marginBottom: 24 }}>
                  Enterprise Learning Platform
                </h1>
                <p style={{ fontSize: 20, color: themeColors.mutedForeground, marginBottom: 40, lineHeight: 1.6 }}>
                  Empower your workforce with scalable, secure, and customizable learning solutions 
                  designed for enterprise organizations.
                </p>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  <Button
                    type="primary"
                    size="large"
                    style={{
                      height: 56,
                      padding: '0 40px',
                      fontSize: 18,
                      fontWeight: 600,
                      borderRadius: 12,
                    }}
                    onClick={() => window.location.href = '/contact'}
                  >
                    Request Demo
                  </Button>
                  <Button
                    size="large"
                    style={{
                      height: 56,
                      padding: '0 40px',
                      fontSize: 18,
                      fontWeight: 600,
                      borderRadius: 12,
                    }}
                    onClick={() => window.location.href = '/pricing'}
                  >
                    View Pricing
                  </Button>
                </div>
              </motion.div>
            </Col>
            <Col xs={24} lg={12}>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                style={{
                  height: 400,
                  background: themeColors.muted,
                  border: `1px solid ${themeColors.border}`,
                  borderRadius: 16,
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
                  style={{ textAlign: 'center' }}
                >
                  <Statistic
                    value={stat.value}
                    suffix={stat.suffix}
                    valueStyle={{ fontSize: 42, fontWeight: 800, color: stat.color }}
                  />
                  <div style={{ marginTop: 8, fontSize: 16, color: themeColors.mutedForeground, fontWeight: 500 }}>
                    {stat.title}
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ padding: '100px 24px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}>
              Enterprise Features
            </h2>
            <p style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}>
              Everything you need to build a world-class learning program
            </p>
          </motion.div>

          <Row gutter={[32, 32]}>
            {features.map((feature, index) => (
              <Col xs={24} sm={12} lg={8} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <Card
                    style={{
                      background: themeColors.card,
                      border: `1px solid ${themeColors.border}`,
                      borderRadius: 12,
                      height: '100%',
                      textAlign: 'center',
                    }}
                    styles={{ body: { padding: 32 } }}
                  >
                    <div style={{ marginBottom: 20 }}>{feature.icon}</div>
                    <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, color: themeColors.foreground }}>
                      {feature.title}
                    </h3>
                    <p style={{ fontSize: 15, color: themeColors.mutedForeground, marginBottom: 0, lineHeight: 1.6 }}>
                      {feature.description}
                    </p>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Benefits Section */}
      <div style={{ padding: '100px 24px', background: themeColors.muted }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <Row gutter={[64, 64]} align="middle">
            <Col xs={24} lg={12}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 24, color: themeColors.foreground }}>
                  What's Included
                </h2>
                <p style={{ fontSize: 18, color: themeColors.mutedForeground, marginBottom: 32, lineHeight: 1.6 }}>
                  Our enterprise plan includes everything you need to succeed
                </p>
                <Row gutter={[16, 16]}>
                  {benefits.map((benefit, index) => (
                    <Col xs={24} sm={12} key={index}>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                        style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                      >
                        <CheckCircleOutlined style={{ fontSize: 20, color: colors.green.primary, flexShrink: 0 }} />
                        <span style={{ fontSize: 15, color: themeColors.foreground }}>{benefit}</span>
                      </motion.div>
                    </Col>
                  ))}
                </Row>
              </motion.div>
            </Col>
            <Col xs={24} lg={12}>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                style={{
                  height: 500,
                  background: themeColors.card,
                  border: `1px solid ${themeColors.border}`,
                  borderRadius: 16,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <TeamOutlined style={{ fontSize: 120, color: themeColors.mutedForeground }} />
              </motion.div>
            </Col>
          </Row>
        </div>
      </div>

      {/* Use Cases Section */}
      <div style={{ padding: '100px 24px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}>
              Use Cases
            </h2>
            <p style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}>
              See how leading organizations use LearnHub
            </p>
          </motion.div>

          <Row gutter={[32, 32]}>
            {useCases.map((useCase, index) => (
              <Col xs={24} sm={12} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <Card
                    style={{
                      background: themeColors.card,
                      border: `1px solid ${themeColors.border}`,
                      borderRadius: 12,
                      height: '100%',
                    }}
                    styles={{ body: { padding: 40 } }}
                  >
                    <div style={{ marginBottom: 24 }}>{useCase.icon}</div>
                    <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16, color: themeColors.foreground }}>
                      {useCase.title}
                    </h3>
                    <p style={{ fontSize: 16, color: themeColors.mutedForeground, marginBottom: 0, lineHeight: 1.6 }}>
                      {useCase.description}
                    </p>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Testimonials Section */}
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
              Trusted by Leading Organizations
            </h2>
            <p style={{ fontSize: 18, color: themeColors.mutedForeground }}>
              See what our enterprise customers have to say
            </p>
          </motion.div>

          <Row gutter={[32, 32]}>
            {testimonials.map((testimonial, index) => (
              <Col xs={24} lg={12} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Card
                    style={{
                      background: themeColors.card,
                      border: `1px solid ${themeColors.border}`,
                      borderRadius: 12,
                      height: '100%',
                    }}
                    styles={{ body: { padding: 40 } }}
                  >
                    <div style={{ marginBottom: 24 }}>{testimonial.logo}</div>
                    <h4 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, color: themeColors.foreground }}>
                      {testimonial.company}
                    </h4>
                    <p style={{ fontSize: 16, color: themeColors.foreground, marginBottom: 24, lineHeight: 1.7, fontStyle: 'italic' }}>
                      "{testimonial.quote}"
                    </p>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 600, color: themeColors.foreground }}>
                        {testimonial.author}
                      </div>
                      <div style={{ fontSize: 14, color: themeColors.mutedForeground }}>
                        {testimonial.role}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* CTA Section */}
      <div style={{ padding: '100px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}>
              Ready to Transform Your Learning Program?
            </h2>
            <p style={{ fontSize: 18, color: themeColors.mutedForeground, marginBottom: 40, lineHeight: 1.6 }}>
              Schedule a demo with our team to see how LearnHub can help your organization achieve its learning goals.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/contact'}
                style={{
                  height: 56,
                  padding: '0 40px',
                  fontSize: 18,
                  fontWeight: 600,
                  borderRadius: 12,
                  background: themeColors.primary,
                  color: themeColors.primaryForeground,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Request Demo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = 'mailto:enterprise@learnhub.com'}
                style={{
                  height: 56,
                  padding: '0 40px',
                  fontSize: 18,
                  fontWeight: 600,
                  borderRadius: 12,
                  background: 'transparent',
                  color: themeColors.foreground,
                  border: `2px solid ${themeColors.border}`,
                  cursor: 'pointer',
                }}
              >
                Contact Sales
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
