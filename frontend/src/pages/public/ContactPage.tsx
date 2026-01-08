import { Form, Input, Button, Row, Col, Card } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined, SendOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { colors, getThemeColors } from '../../theme/colors';
import { useState, useMemo } from 'react';
import { message } from 'antd';
import { useThemeStore } from '../../store/themeStore';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const onFinish = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      message.success('Message sent successfully! We\'ll get back to you soon.');
      form.resetFields();
      setLoading(false);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <MailOutlined style={{ fontSize: 32, color: colors.blue.primary }} />,
      title: 'Email Us',
      content: 'support@learnhub.com',
      link: 'mailto:support@learnhub.com',
    },
    {
      icon: <PhoneOutlined style={{ fontSize: 32, color: colors.green.primary }} />,
      title: 'Call Us',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
    },
    {
      icon: <EnvironmentOutlined style={{ fontSize: 32, color: colors.red.primary }} />,
      title: 'Visit Us',
      content: '123 Learning St, San Francisco, CA 94102',
      link: 'https://maps.google.com',
    },
  ];

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
      {/* Hero Section */}
      <div style={{ background: themeColors.muted, color: themeColors.foreground, padding: '80px 24px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', textAlign: 'center' }}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: 48, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}
          >
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}
          >
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </motion.p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div style={{ padding: '80px 24px', background: themeColors.muted }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <Row gutter={[32, 32]}>
            {contactInfo.map((info, index) => (
              <Col xs={24} md={8} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <Card
                    style={{
                      textAlign: 'center',
                      background: themeColors.card,
                      border: `1px solid ${themeColors.border}`,
                      borderRadius: 12,
                      height: '100%',
                    }}
                  >
                    <div style={{ marginBottom: 24 }}>{info.icon}</div>
                    <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, color: themeColors.foreground }}>
                      {info.title}
                    </h3>
                    <a
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: 16, color: themeColors.mutedForeground }}
                    >
                      {info.content}
                    </a>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Contact Form */}
      <div style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16, textAlign: 'center', color: themeColors.foreground }}>
              Send Us a Message
            </h2>
            <p style={{ fontSize: 16, color: themeColors.mutedForeground, textAlign: 'center', marginBottom: 48 }}>
              Fill out the form below and we'll get back to you within 24 hours
            </p>

            <Card style={{ background: themeColors.card, border: `1px solid ${themeColors.border}`, borderRadius: 12 }}>
              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                size="large"
                requiredMark={false}
              >
                <Row gutter={16}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="First Name"
                      name="firstName"
                      rules={[{ required: true, message: 'Please enter your first name' }]}
                    >
                      <Input
                        placeholder="John"
                        style={{ borderRadius: 8, height: 48 }}
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="Last Name"
                      name="lastName"
                      rules={[{ required: true, message: 'Please enter your last name' }]}
                    >
                      <Input
                        placeholder="Doe"
                        style={{ borderRadius: 8, height: 48 }}
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    { required: true, message: 'Please enter your email' },
                    { type: 'email', message: 'Please enter a valid email' },
                  ]}
                >
                  <Input
                    placeholder="john.doe@example.com"
                    style={{ borderRadius: 8, height: 48 }}
                  />
                </Form.Item>

                <Form.Item
                  label="Subject"
                  name="subject"
                  rules={[{ required: true, message: 'Please enter a subject' }]}
                >
                  <Input
                    placeholder="How can we help you?"
                    style={{ borderRadius: 8, height: 48 }}
                  />
                </Form.Item>

                <Form.Item
                  label="Message"
                  name="message"
                  rules={[{ required: true, message: 'Please enter your message' }]}
                >
                  <Input.TextArea
                    rows={6}
                    placeholder="Tell us more about your inquiry..."
                    style={{ borderRadius: 8 }}
                  />
                </Form.Item>

                <Form.Item>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="primary"
                      htmlType="submit"
                      block
                      loading={loading}
                      icon={<SendOutlined />}
                      style={{
                        height: 48,
                        fontSize: 16,
                        fontWeight: 600,
                        background: themeColors.primary,
                        border: 'none',
                        borderRadius: 8,
                      }}
                    >
                      Send Message
                    </Button>
                  </motion.div>
                </Form.Item>
              </Form>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
