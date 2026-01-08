import { useMemo } from 'react';
import { Row, Col, Card, Timeline } from 'antd';
import {
  SafetyOutlined,
  LockOutlined,
  SecurityScanOutlined,
  AuditOutlined,
  CloudServerOutlined,
  CheckCircleOutlined,
  EyeOutlined,
  KeyOutlined,
  FileProtectOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { colors, getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

export default function SecurityPage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const features = [
    {
      icon: <LockOutlined style={{ fontSize: 40, color: colors.blue.primary }} />,
      title: 'End-to-End Encryption',
      description: 'All data is encrypted in transit and at rest using industry-standard AES-256 encryption.',
    },
    {
      icon: <SecurityScanOutlined style={{ fontSize: 40, color: colors.green.primary }} />,
      title: 'SOC 2 Type II Certified',
      description: 'We maintain SOC 2 Type II compliance with annual audits by independent third parties.',
    },
    {
      icon: <KeyOutlined style={{ fontSize: 40, color: colors.yellow.primary }} />,
      title: 'Multi-Factor Authentication',
      description: 'Protect your account with 2FA using authenticator apps or SMS verification.',
    },
    {
      icon: <CloudServerOutlined style={{ fontSize: 40, color: colors.red.primary }} />,
      title: 'Secure Infrastructure',
      description: 'Hosted on AWS with automatic backups, DDoS protection, and 99.9% uptime SLA.',
    },
    {
      icon: <AuditOutlined style={{ fontSize: 40, color: colors.blue.primary }} />,
      title: 'Regular Security Audits',
      description: 'Quarterly penetration testing and security audits by certified security professionals.',
    },
    {
      icon: <EyeOutlined style={{ fontSize: 40, color: colors.green.primary }} />,
      title: 'Privacy by Design',
      description: 'We collect only essential data and never sell your information to third parties.',
    },
  ];

  const compliance = [
    {
      icon: <CheckCircleOutlined style={{ fontSize: 32, color: colors.green.primary }} />,
      title: 'GDPR Compliant',
      description: 'Full compliance with EU General Data Protection Regulation',
    },
    {
      icon: <CheckCircleOutlined style={{ fontSize: 32, color: colors.green.primary }} />,
      title: 'CCPA Compliant',
      description: 'California Consumer Privacy Act compliance',
    },
    {
      icon: <CheckCircleOutlined style={{ fontSize: 32, color: colors.green.primary }} />,
      title: 'FERPA Compliant',
      description: 'Family Educational Rights and Privacy Act compliance',
    },
    {
      icon: <CheckCircleOutlined style={{ fontSize: 32, color: colors.green.primary }} />,
      title: 'ISO 27001',
      description: 'Information security management system certification',
    },
  ];

  const practices = [
    {
      icon: <FileProtectOutlined style={{ fontSize: 40, color: colors.blue.primary }} />,
      title: 'Data Protection',
      items: [
        'All data encrypted at rest using AES-256',
        'TLS 1.3 for data in transit',
        'Regular automated backups',
        'Secure data deletion procedures',
      ],
    },
    {
      icon: <TeamOutlined style={{ fontSize: 40, color: colors.green.primary }} />,
      title: 'Access Control',
      items: [
        'Role-based access control (RBAC)',
        'Principle of least privilege',
        'Regular access reviews',
        'Secure authentication protocols',
      ],
    },
    {
      icon: <SafetyOutlined style={{ fontSize: 40, color: colors.yellow.primary }} />,
      title: 'Incident Response',
      items: [
        '24/7 security monitoring',
        'Automated threat detection',
        'Incident response team',
        'Transparent breach notification',
      ],
    },
  ];

  const timeline = [
    {
      color: colors.blue.primary,
      children: (
        <>
          <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: themeColors.foreground }}>
            2024 - SOC 2 Type II Certification
          </h4>
          <p style={{ color: themeColors.mutedForeground, marginBottom: 0 }}>
            Achieved SOC 2 Type II certification after rigorous third-party audit
          </p>
        </>
      ),
    },
    {
      color: colors.green.primary,
      children: (
        <>
          <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: themeColors.foreground }}>
            2023 - ISO 27001 Certification
          </h4>
          <p style={{ color: themeColors.mutedForeground, marginBottom: 0 }}>
            Obtained ISO 27001 certification for information security management
          </p>
        </>
      ),
    },
    {
      color: colors.yellow.primary,
      children: (
        <>
          <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: themeColors.foreground }}>
            2023 - Bug Bounty Program Launch
          </h4>
          <p style={{ color: themeColors.mutedForeground, marginBottom: 0 }}>
            Launched public bug bounty program with HackerOne
          </p>
        </>
      ),
    },
    {
      color: colors.red.primary,
      children: (
        <>
          <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: themeColors.foreground }}>
            2022 - Security Team Expansion
          </h4>
          <p style={{ color: themeColors.mutedForeground, marginBottom: 0 }}>
            Expanded dedicated security team to 10+ professionals
          </p>
        </>
      ),
    },
  ];

  return (
    <div style={{ background: themeColors.background }}>
      {/* Hero Section */}
      <div
        style={{
          background: themeColors.muted,
          color: themeColors.foreground,
          padding: '100px 24px',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: 32 }}
          >
            <SafetyOutlined style={{ fontSize: 80, color: colors.green.primary }} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: 56, fontWeight: 800, marginBottom: 24 }}
          >
            Security & Privacy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: 20,
              color: themeColors.mutedForeground,
              maxWidth: 800,
              margin: '0 auto',
              lineHeight: 1.6,
            }}
          >
            Your trust is our top priority. We implement industry-leading security measures 
            to protect your data and ensure your privacy at every step.
          </motion.p>
        </div>
      </div>

      {/* Security Features */}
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
              Enterprise-Grade Security
            </h2>
            <p style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}>
              We use the same security standards as banks and financial institutions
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

      {/* Compliance Section */}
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
              Compliance & Certifications
            </h2>
            <p style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}>
              We meet the highest standards for data protection and privacy
            </p>
          </motion.div>

          <Row gutter={[32, 32]}>
            {compliance.map((item, index) => (
              <Col xs={24} sm={12} key={index}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card
                    style={{
                      background: themeColors.card,
                      border: `1px solid ${themeColors.border}`,
                      borderRadius: 12,
                    }}
                    styles={{ body: { padding: 32 } }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
                      <div>{item.icon}</div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, color: themeColors.foreground }}>
                          {item.title}
                        </h3>
                        <p style={{ fontSize: 15, color: themeColors.mutedForeground, marginBottom: 0 }}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Security Practices */}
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
              Our Security Practices
            </h2>
            <p style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}>
              Comprehensive security measures at every layer
            </p>
          </motion.div>

          <Row gutter={[32, 32]}>
            {practices.map((practice, index) => (
              <Col xs={24} lg={8} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card
                    style={{
                      background: themeColors.card,
                      border: `1px solid ${themeColors.border}`,
                      borderRadius: 12,
                      height: '100%',
                    }}
                    styles={{ body: { padding: 32 } }}
                  >
                    <div style={{ marginBottom: 24, textAlign: 'center' }}>{practice.icon}</div>
                    <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20, color: themeColors.foreground, textAlign: 'center' }}>
                      {practice.title}
                    </h3>
                    <ul style={{ paddingLeft: 20, margin: 0 }}>
                      {practice.items.map((item, i) => (
                        <li
                          key={i}
                          style={{
                            fontSize: 15,
                            color: themeColors.mutedForeground,
                            marginBottom: 12,
                            lineHeight: 1.6,
                          }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Timeline Section */}
      <div style={{ padding: '100px 24px', background: themeColors.muted }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: 60 }}
          >
            <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}>
              Security Milestones
            </h2>
            <p style={{ fontSize: 18, color: themeColors.mutedForeground }}>
              Our commitment to security continues to grow
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card
              style={{
                background: themeColors.card,
                border: `1px solid ${themeColors.border}`,
                borderRadius: 12,
              }}
              styles={{ body: { padding: 40 } }}
            >
              <Timeline items={timeline} />
            </Card>
          </motion.div>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}>
              Have Security Questions?
            </h2>
            <p style={{ fontSize: 18, color: themeColors.mutedForeground, marginBottom: 32, lineHeight: 1.6 }}>
              Our security team is here to answer any questions about our practices and certifications.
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
                Contact Security Team
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('https://trust.learnhub.com', '_blank')}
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
                View Trust Center
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
