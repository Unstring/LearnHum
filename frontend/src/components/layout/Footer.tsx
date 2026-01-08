import { Row, Col, Input, Button } from 'antd';
import { 
  FacebookOutlined, TwitterOutlined, LinkedinOutlined, 
  InstagramOutlined, YoutubeOutlined, GithubOutlined,
  MailOutlined, PhoneOutlined, EnvironmentOutlined,
  SendOutlined
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { colors, getThemeColors } from '../../theme/colors';
import { useState, useMemo } from 'react';
import { message } from 'antd';
import { useThemeStore } from '../../store/themeStore';

interface FooterProps {
  isFullWidth?: boolean;
}

export default function Footer({ isFullWidth = false }: FooterProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const maxWidth = isFullWidth ? '100%' : 1400;

  const handleSubscribe = async () => {
    if (!email) {
      message.warning('Please enter your email');
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      message.success('Successfully subscribed to newsletter!');
      setEmail('');
      setLoading(false);
    }, 1000);
  };

  const footerLinks = {
    company: [
      { label: 'About Us', path: '/about' },
      { label: 'Careers', path: '/careers' },
      { label: 'Press', path: '/press' },
      { label: 'Blog', path: '/blog' },
      { label: 'Contact', path: '/contact' },
    ],
    resources: [
      { label: 'Help Center', path: '/help' },
      { label: 'Documentation', path: '/docs' },
      { label: 'API Reference', path: '/api' },
      { label: 'Community', path: '/community' },
      { label: 'Status', path: '/status' },
    ],
    legal: [
      { label: 'Terms of Service', path: '/terms' },
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Cookie Policy', path: '/cookies' },
      { label: 'Refund Policy', path: '/refunds' },
      { label: 'Accessibility', path: '/accessibility' },
    ],
    courses: [
      { label: 'Browse Courses', path: '/courses' },
      { label: 'Become Instructor', path: '/teach' },
      { label: 'Enterprise', path: '/enterprise' },
      { label: 'Pricing', path: '/pricing' },
      { label: 'Free Courses', path: '/courses?type=free' },
    ],
  };

  const socialLinks = [
    { icon: <FacebookOutlined />, url: 'https://facebook.com', color: colors.blue.primary },
    { icon: <TwitterOutlined />, url: 'https://twitter.com', color: colors.blue.primary },
    { icon: <LinkedinOutlined />, url: 'https://linkedin.com', color: colors.blue.primary },
    { icon: <InstagramOutlined />, url: 'https://instagram.com', color: colors.red.primary },
    { icon: <YoutubeOutlined />, url: 'https://youtube.com', color: colors.red.primary },
    { icon: <GithubOutlined />, url: 'https://github.com', color: colors.gray[900] },
  ];

  return (
    <footer style={{ background: themeColors.card, color: themeColors.foreground, marginTop: 'auto', borderTop: `1px solid ${themeColors.border}` }}>
      {/* Newsletter Section */}
      <div style={{ borderBottom: `1px solid ${themeColors.border}` }}>
        <div style={{ maxWidth, margin: '0 auto', padding: '60px 24px' }}>
          <Row gutter={[48, 32]} align="middle">
            <Col xs={24} md={12}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12, color: themeColors.foreground }}>
                  Subscribe to Our Newsletter
                </h3>
                <p style={{ fontSize: 16, color: themeColors.mutedForeground, marginBottom: 0 }}>
                  Get the latest courses, updates, and exclusive offers delivered to your inbox.
                </p>
              </motion.div>
            </Col>
            <Col xs={24} md={12}>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                style={{ display: 'flex', gap: 12 }}
              >
                <Input
                  size="large"
                  placeholder="Enter your email"
                  prefix={<MailOutlined style={{ color: themeColors.mutedForeground }} />}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onPressEnter={handleSubscribe}
                  style={{
                    height: 48,
                    background: themeColors.input,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 8,
                    color: themeColors.foreground,
                  }}
                />
                <Button
                  type="primary"
                  size="large"
                  icon={<SendOutlined />}
                  loading={loading}
                  onClick={handleSubscribe}
                  style={{
                    height: 48,
                    padding: '0 32px',
                    background: colors.blue.primary,
                    border: 'none',
                    borderRadius: 8,
                  }}
                >
                  Subscribe
                </Button>
              </motion.div>
            </Col>
          </Row>
        </div>
      </div>

      {/* Main Footer Content */}
      <div style={{ maxWidth, margin: '0 auto', padding: '60px 24px' }}>
        <Row gutter={[48, 48]}>
          {/* Company Info */}
          <Col xs={24} sm={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}>
                LearnHub
              </h3>
              <p style={{ color: themeColors.mutedForeground, marginBottom: 24, lineHeight: 1.6 }}>
                Empowering learners worldwide with quality education and expert-led courses.
              </p>
              <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: themeColors.muted,
                      border: `1px solid ${themeColors.border}`,
                      color: themeColors.foreground,
                      fontSize: 18,
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
              <div style={{ color: themeColors.mutedForeground, fontSize: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <MailOutlined />
                  <span>support@learnhub.com</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <PhoneOutlined />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <EnvironmentOutlined />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </motion.div>
          </Col>

          {/* Company Links */}
          <Col xs={12} sm={6} lg={4}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, color: themeColors.foreground }}>
                Company
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {footerLinks.company.map((link, index) => (
                  <li key={index} style={{ marginBottom: 12 }}>
                    <Link
                      to={link.path}
                      style={{
                        color: themeColors.mutedForeground,
                        fontSize: 14,
                        transition: 'color 0.3s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = colors.blue.primary)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = themeColors.mutedForeground)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Col>

          {/* Resources Links */}
          <Col xs={12} sm={6} lg={4}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, color: themeColors.foreground }}>
                Resources
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {footerLinks.resources.map((link, index) => (
                  <li key={index} style={{ marginBottom: 12 }}>
                    <Link
                      to={link.path}
                      style={{
                        color: themeColors.mutedForeground,
                        fontSize: 14,
                        transition: 'color 0.3s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = colors.blue.primary)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = themeColors.mutedForeground)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Col>

          {/* Courses Links */}
          <Col xs={12} sm={6} lg={5}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, color: themeColors.foreground }}>
                Courses
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {footerLinks.courses.map((link, index) => (
                  <li key={index} style={{ marginBottom: 12 }}>
                    <Link
                      to={link.path}
                      style={{
                        color: themeColors.mutedForeground,
                        fontSize: 14,
                        transition: 'color 0.3s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = colors.blue.primary)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = themeColors.mutedForeground)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Col>

          {/* Legal Links */}
          <Col xs={12} sm={6} lg={5}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, color: themeColors.foreground }}>
                Legal
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {footerLinks.legal.map((link, index) => (
                  <li key={index} style={{ marginBottom: 12 }}>
                    <Link
                      to={link.path}
                      style={{
                        color: themeColors.mutedForeground,
                        fontSize: 14,
                        transition: 'color 0.3s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = colors.blue.primary)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = themeColors.mutedForeground)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Col>
        </Row>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: `1px solid ${themeColors.border}` }}>
        <div style={{ maxWidth, margin: '0 auto', padding: '24px' }}>
          <Row justify="space-between" align="middle">
            <Col xs={24} md={12} style={{ textAlign: 'center', marginBottom: 16 }}>
              <p style={{ color: themeColors.mutedForeground, fontSize: 14, marginBottom: 0 }}>
                © {new Date().getFullYear()} LearnHub. All rights reserved.
              </p>
            </Col>
            <Col xs={24} md={12} style={{ textAlign: 'center' }}>
              <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/sitemap" style={{ color: themeColors.mutedForeground, fontSize: 14 }}>
                  Sitemap
                </Link>
                <Link to="/security" style={{ color: themeColors.mutedForeground, fontSize: 14 }}>
                  Security
                </Link>
                <Link to="/gdpr" style={{ color: themeColors.mutedForeground, fontSize: 14 }}>
                  GDPR
                </Link>
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </footer>
  );
}
