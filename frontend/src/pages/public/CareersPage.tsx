import { useMemo, useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Row, Col, Card, Button, Form, Input, InputNumber, message, Space, Tag, Spin, Empty } from 'antd';
import {
  RocketOutlined,
  HeartOutlined,
  TeamOutlined,
  TrophyOutlined,
  DollarOutlined,
  GlobalOutlined,
  LinkedinOutlined,
  GithubOutlined,
  LinkOutlined,
  PlusOutlined,
  DeleteOutlined,
  EnvironmentOutlined,
  ClockCircleOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useMutation, useQuery } from '@tanstack/react-query';
import { colors, getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import { careersApi, type CareerApplicationRequest } from '../../api/careers';
import { jobsApi, type JobPostingResponse } from '../../api/jobs';

const { TextArea } = Input;

export default function CareersPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const [form] = Form.useForm();
  const [customUrls, setCustomUrls] = useState<Array<{ key: string; value: string }>>([]);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<number | null>(null);
  const [selectedJobTitle, setSelectedJobTitle] = useState<string>('');

  const { data: jobs, isLoading: jobsLoading } = useQuery({
    queryKey: ['jobs'],
    queryFn: jobsApi.getAllJobs,
  });

  useEffect(() => {
    if (location.state?.jobId) {
      setSelectedJobId(location.state.jobId);
      setSelectedJobTitle(location.state.jobTitle || '');
      setShowApplicationForm(true);
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
  }, [location.state]);

  const submitMutation = useMutation({
    mutationFn: (data: CareerApplicationRequest & { jobId?: number }) => careersApi.submitApplication(data),
    onSuccess: () => {
      message.success('Application submitted successfully! We will contact you soon.');
      form.resetFields();
      setCustomUrls([]);
      setShowApplicationForm(false);
      setSelectedJobId(null);
      setSelectedJobTitle('');
    },
    onError: () => {
      message.error('Failed to submit application. Please try again.');
    },
  });

  const handleSubmit = (values: any) => {
    const customUrlsObj: Record<string, string> = {};
    customUrls.forEach(url => {
      if (url.key && url.value) {
        customUrlsObj[url.key] = url.value;
      }
    });

    const data: CareerApplicationRequest & { jobId?: number } = {
      ...values,
      customUrls: Object.keys(customUrlsObj).length > 0 ? customUrlsObj : undefined,
      jobId: selectedJobId || undefined,
    };

    submitMutation.mutate(data);
  };

  const handleApplyClick = (job: JobPostingResponse) => {
    setSelectedJobId(job.id);
    setSelectedJobTitle(job.title);
    setShowApplicationForm(true);
    setTimeout(() => {
      document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const featuredJobs = jobs?.filter((job: JobPostingResponse) => job.isFeatured) || [];
  const regularJobs = jobs?.filter((job: JobPostingResponse) => !job.isFeatured) || [];

  const addCustomUrl = () => {
    setCustomUrls([...customUrls, { key: '', value: '' }]);
  };

  const removeCustomUrl = (index: number) => {
    setCustomUrls(customUrls.filter((_, i) => i !== index));
  };

  const updateCustomUrl = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...customUrls];
    updated[index][field] = value;
    setCustomUrls(updated);
  };

  const benefits = [
    {
      icon: <DollarOutlined style={{ fontSize: 40, color: colors.green.primary }} />,
      title: 'Competitive Salary',
      description: 'Industry-leading compensation packages',
    },
    {
      icon: <HeartOutlined style={{ fontSize: 40, color: colors.red.primary }} />,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance',
    },
    {
      icon: <GlobalOutlined style={{ fontSize: 40, color: colors.blue.primary }} />,
      title: 'Remote First',
      description: 'Work from anywhere in the world',
    },
    {
      icon: <TrophyOutlined style={{ fontSize: 40, color: colors.yellow.primary }} />,
      title: 'Learning Budget',
      description: 'Annual professional development budget',
    },
    {
      icon: <TeamOutlined style={{ fontSize: 40, color: colors.green.primary }} />,
      title: 'Great Team',
      description: 'Work with passionate professionals',
    },
    {
      icon: <RocketOutlined style={{ fontSize: 40, color: colors.blue.primary }} />,
      title: 'Growth',
      description: 'Continuous learning and career growth',
    },
  ];

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
      {/* Hero Section */}
      <div style={{ background: themeColors.muted, padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: 56, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}
          >
            Join Our Team
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}
          >
            Help us build the future of online education. We're looking for talented individuals who are passionate about making learning accessible to everyone.
          </motion.p>
        </div>
      </div>

      {/* Benefits Section */}
      <div style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ fontSize: 36, fontWeight: 700, textAlign: 'center', marginBottom: 48, color: themeColors.foreground }}>
            Why Work With Us
          </h2>
          <Row gutter={[32, 32]}>
            {benefits.map((benefit, index) => (
              <Col xs={24} sm={12} lg={8} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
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
                    <div style={{ marginBottom: 20 }}>{benefit.icon}</div>
                    <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12, color: themeColors.foreground }}>
                      {benefit.title}
                    </h3>
                    <p style={{ fontSize: 14, color: themeColors.mutedForeground, margin: 0 }}>
                      {benefit.description}
                    </p>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Open Positions Section */}
      <div style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ fontSize: 36, fontWeight: 700, textAlign: 'center', marginBottom: 48, color: themeColors.foreground }}>
            Open Positions
          </h2>

          {jobsLoading ? (
            <div style={{ textAlign: 'center', padding: 60 }}>
              <Spin size="large" />
            </div>
          ) : jobs && jobs.length > 0 ? (
            <>
              {/* Featured Jobs */}
              {featuredJobs.length > 0 && (
                <div style={{ marginBottom: 48 }}>
                  <h3 style={{ fontSize: 24, fontWeight: 600, marginBottom: 24, color: themeColors.foreground }}>
                    Featured Positions
                  </h3>
                  <Row gutter={[24, 24]}>
                    {featuredJobs.map((job: JobPostingResponse, index: number) => (
                      <Col xs={24} lg={12} key={job.id}>
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <Card
                            hoverable
                            style={{
                              background: themeColors.card,
                              border: `2px solid ${colors.yellow.primary}`,
                              borderRadius: 12,
                              height: '100%',
                            }}
                            styles={{ body: { padding: 32 } }}
                          >
                            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                              <Tag color="gold">Featured</Tag>
                              <Tag color="blue">{job.department}</Tag>
                              <Tag color="green">{job.type}</Tag>
                            </div>
                            <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12, color: themeColors.foreground }}>
                              {job.title}
                            </h3>
                            <div style={{ display: 'flex', gap: 16, marginBottom: 16, fontSize: 14, color: themeColors.mutedForeground, flexWrap: 'wrap' }}>
                              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                <EnvironmentOutlined /> {job.location}
                              </span>
                              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                <ClockCircleOutlined /> {job.type}
                              </span>
                              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                <TeamOutlined /> {job.level}
                              </span>
                            </div>
                            <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 24, lineHeight: 1.6 }}>
                              {job.description.substring(0, 150)}...
                            </p>
                            <div style={{ display: 'flex', gap: 12 }}>
                              <Button
                                type="primary"
                                onClick={() => navigate(`/careers/${job.slug}`)}
                                icon={<ArrowRightOutlined />}
                              >
                                View Details
                              </Button>
                              <Button onClick={() => handleApplyClick(job)}>
                                Quick Apply
                              </Button>
                            </div>
                          </Card>
                        </motion.div>
                      </Col>
                    ))}
                  </Row>
                </div>
              )}

              {/* Regular Jobs */}
              {regularJobs.length > 0 && (
                <div>
                  <h3 style={{ fontSize: 24, fontWeight: 600, marginBottom: 24, color: themeColors.foreground }}>
                    All Positions
                  </h3>
                  <Row gutter={[24, 24]}>
                    {regularJobs.map((job: JobPostingResponse, index: number) => (
                      <Col xs={24} lg={12} key={job.id}>
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <Card
                            hoverable
                            style={{
                              background: themeColors.card,
                              border: `1px solid ${themeColors.border}`,
                              borderRadius: 12,
                              height: '100%',
                            }}
                            styles={{ body: { padding: 32 } }}
                          >
                            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                              <Tag color="blue">{job.department}</Tag>
                              <Tag color="green">{job.type}</Tag>
                            </div>
                            <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12, color: themeColors.foreground }}>
                              {job.title}
                            </h3>
                            <div style={{ display: 'flex', gap: 16, marginBottom: 16, fontSize: 14, color: themeColors.mutedForeground, flexWrap: 'wrap' }}>
                              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                <EnvironmentOutlined /> {job.location}
                              </span>
                              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                <ClockCircleOutlined /> {job.type}
                              </span>
                              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                <TeamOutlined /> {job.level}
                              </span>
                            </div>
                            <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 24, lineHeight: 1.6 }}>
                              {job.description.substring(0, 150)}...
                            </p>
                            <div style={{ display: 'flex', gap: 12 }}>
                              <Button
                                type="primary"
                                onClick={() => navigate(`/careers/${job.slug}`)}
                                icon={<ArrowRightOutlined />}
                              >
                                View Details
                              </Button>
                              <Button onClick={() => handleApplyClick(job)}>
                                Quick Apply
                              </Button>
                            </div>
                          </Card>
                        </motion.div>
                      </Col>
                    ))}
                  </Row>
                </div>
              )}
            </>
          ) : (
            <Card
              style={{
                background: themeColors.card,
                border: `1px solid ${themeColors.border}`,
                borderRadius: 12,
              }}
              styles={{ body: { padding: 60 } }}
            >
              <Empty description="No open positions at the moment. Check back soon!" />
            </Card>
          )}
        </div>
      </div>

      {/* Application Form Section */}
      {showApplicationForm && (
        <div id="application-form" style={{ padding: '80px 24px', background: themeColors.muted }}>
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <h2 style={{ fontSize: 36, fontWeight: 700, textAlign: 'center', marginBottom: 16, color: themeColors.foreground }}>
              Apply {selectedJobTitle ? `for ${selectedJobTitle}` : 'Now'}
            </h2>
            <p style={{ fontSize: 16, textAlign: 'center', marginBottom: 48, color: themeColors.mutedForeground }}>
              Fill out the form below and we'll get back to you soon
            </p>

          <Card
            style={{
              background: themeColors.card,
              border: `1px solid ${themeColors.border}`,
              borderRadius: 12,
            }}
            styles={{ body: { padding: 40 } }}
          >
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              requiredMark="optional"
            >
              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="fullName"
                    label="Full Name"
                    rules={[{ required: true, message: 'Please enter your full name' }]}
                  >
                    <Input size="large" placeholder="John Doe" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="email"
                    label="Email"
                    rules={[
                      { required: true, message: 'Please enter your email' },
                      { type: 'email', message: 'Please enter a valid email' },
                    ]}
                  >
                    <Input size="large" placeholder="john@example.com" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item name="phone" label="Phone (Optional)">
                    <Input size="large" placeholder="+1 234 567 8900" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="location"
                    label="Location"
                    rules={[{ required: true, message: 'Please enter your location' }]}
                  >
                    <Input size="large" placeholder="San Francisco, CA" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                name="linkedinUrl"
                label={
                  <span>
                    <LinkedinOutlined /> LinkedIn URL
                  </span>
                }
                rules={[
                  { required: true, message: 'Please enter your LinkedIn URL' },
                  { type: 'url', message: 'Please enter a valid URL' },
                ]}
              >
                <Input size="large" placeholder="https://linkedin.com/in/johndoe" />
              </Form.Item>

              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="portfolioUrl"
                    label={
                      <span>
                        <LinkOutlined /> Portfolio URL (Optional)
                      </span>
                    }
                    rules={[{ type: 'url', message: 'Please enter a valid URL' }]}
                  >
                    <Input size="large" placeholder="https://yourportfolio.com" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="githubUrl"
                    label={
                      <span>
                        <GithubOutlined /> GitHub URL (Optional)
                      </span>
                    }
                    rules={[{ type: 'url', message: 'Please enter a valid URL' }]}
                  >
                    <Input size="large" placeholder="https://github.com/johndoe" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                name="resumeUrl"
                label="Resume URL (Optional)"
                rules={[{ type: 'url', message: 'Please enter a valid URL' }]}
              >
                <Input size="large" placeholder="https://drive.google.com/..." />
              </Form.Item>

              {/* Custom URLs */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <label style={{ fontSize: 14, fontWeight: 500, color: themeColors.foreground }}>
                    Additional Profile URLs (Optional)
                  </label>
                  <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={addCustomUrl}
                    size="small"
                  >
                    Add URL
                  </Button>
                </div>
                {customUrls.map((url, index) => (
                  <Space key={index} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                    <Input
                      placeholder="Platform name (e.g., Twitter)"
                      value={url.key}
                      onChange={(e) => updateCustomUrl(index, 'key', e.target.value)}
                      style={{ width: 200 }}
                    />
                    <Input
                      placeholder="URL"
                      value={url.value}
                      onChange={(e) => updateCustomUrl(index, 'value', e.target.value)}
                      style={{ flex: 1 }}
                    />
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => removeCustomUrl(index)}
                    />
                  </Space>
                ))}
              </div>

              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="yearsOfExperience"
                    label="Years of Experience"
                    rules={[{ required: true, message: 'Please enter years of experience' }]}
                  >
                    <InputNumber size="large" min={0} max={50} style={{ width: '100%' }} placeholder="5" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="currentRole"
                    label="Current Role"
                    rules={[{ required: true, message: 'Please enter your current role' }]}
                  >
                    <Input size="large" placeholder="Senior Software Engineer" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item name="currentCompany" label="Current Company (Optional)">
                <Input size="large" placeholder="Tech Corp" />
              </Form.Item>

              <Form.Item name="skills" label="Skills (Optional)">
                <TextArea
                  rows={3}
                  placeholder="React, Node.js, TypeScript, AWS, etc."
                />
              </Form.Item>

              <Form.Item name="coverLetter" label="Cover Letter (Optional)">
                <TextArea
                  rows={6}
                  placeholder="Tell us why you'd be a great fit for our team..."
                />
              </Form.Item>

              <Form.Item style={{ marginBottom: 0 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  block
                  loading={submitMutation.isPending}
                >
                  Submit Application
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </div>
      </div>
      )}
    </div>
  );
}
