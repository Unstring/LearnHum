import { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Row, Col, Card, Button, Tag, Spin, Divider } from 'antd';
import {
  EnvironmentOutlined,
  ClockCircleOutlined,
  TeamOutlined,
  DollarOutlined,
  CalendarOutlined,
  ArrowLeftOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import { jobsApi } from '../../api/jobs';

export default function JobDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const { data: job, isLoading } = useQuery({
    queryKey: ['job', slug],
    queryFn: () => jobsApi.getJobBySlug(slug!),
    enabled: !!slug,
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleApply = () => {
    navigate('/careers', { state: { jobId: job?.id, jobTitle: job?.title } });
  };

  if (isLoading) {
    return (
      <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!job) {
    return (
      <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: themeColors.foreground }}>Job Not Found</h2>
          <Button type="primary" onClick={() => navigate('/careers')} style={{ marginTop: 24 }}>
            Back to Careers
          </Button>
        </div>
      </div>
    );
  }

  const renderList = (text: string) => {
    return text.split('\n').filter(line => line.trim()).map((line, index) => (
      <div key={index} style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        <CheckCircleOutlined style={{ color: themeColors.primary, marginTop: 4, flexShrink: 0 }} />
        <span style={{ color: themeColors.foreground }}>{line.replace(/^-\s*/, '')}</span>
      </div>
    ));
  };

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
      {/* Header */}
      <div style={{ background: themeColors.muted, padding: '40px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/careers')}
            style={{ marginBottom: 24, color: themeColors.mutedForeground }}
          >
            Back to Careers
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              {job.isFeatured && (
                <Tag color="gold" style={{ fontSize: 12, padding: '4px 12px' }}>Featured</Tag>
              )}
              <Tag color="blue" style={{ fontSize: 12, padding: '4px 12px' }}>{job.department}</Tag>
              <Tag color="green" style={{ fontSize: 12, padding: '4px 12px' }}>{job.type}</Tag>
              <Tag color="purple" style={{ fontSize: 12, padding: '4px 12px' }}>{job.level}</Tag>
            </div>

            <h1 style={{ fontSize: 48, fontWeight: 800, marginBottom: 24, color: themeColors.foreground }}>
              {job.title}
            </h1>

            <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', fontSize: 16, color: themeColors.mutedForeground }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <EnvironmentOutlined />
                <span>{job.location}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ClockCircleOutlined />
                <span>{job.type}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <TeamOutlined />
                <span>{job.level} Level</span>
              </div>
              {job.salaryRange && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <DollarOutlined />
                  <span>{job.salaryRange}</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Row gutter={[32, 32]}>
            <Col xs={24} lg={16}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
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
                  <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16, color: themeColors.foreground }}>
                    About the Role
                  </h2>
                  <p style={{ fontSize: 16, lineHeight: 1.8, color: themeColors.mutedForeground, marginBottom: 32 }}>
                    {job.description}
                  </p>

                  <Divider />

                  <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 20, color: themeColors.foreground }}>
                    Responsibilities
                  </h3>
                  <div style={{ marginBottom: 32 }}>
                    {renderList(job.responsibilities)}
                  </div>

                  <Divider />

                  <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 20, color: themeColors.foreground }}>
                    Requirements
                  </h3>
                  <div style={{ marginBottom: 32 }}>
                    {renderList(job.requirements)}
                  </div>

                  {job.niceToHave && (
                    <>
                      <Divider />
                      <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 20, color: themeColors.foreground }}>
                        Nice to Have
                      </h3>
                      <div style={{ marginBottom: 32 }}>
                        {renderList(job.niceToHave)}
                      </div>
                    </>
                  )}

                  {job.benefits && (
                    <>
                      <Divider />
                      <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 20, color: themeColors.foreground }}>
                        Benefits
                      </h3>
                      <div>
                        {renderList(job.benefits)}
                      </div>
                    </>
                  )}
                </Card>
              </motion.div>
            </Col>

            <Col xs={24} lg={8}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                style={{ position: 'sticky', top: 24 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                    marginBottom: 24,
                  }}
                  styles={{ body: { padding: 32 } }}
                >
                  <Button
                    type="primary"
                    size="large"
                    block
                    onClick={handleApply}
                    style={{ marginBottom: 24, height: 48, fontSize: 16, fontWeight: 600 }}
                  >
                    Apply for this Position
                  </Button>

                  <Divider />

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div>
                      <div style={{ fontSize: 12, color: themeColors.mutedForeground, marginBottom: 4 }}>
                        Posted
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: themeColors.foreground, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CalendarOutlined />
                        {formatDate(job.postedAt)}
                      </div>
                    </div>

                    {job.closingAt && (
                      <div>
                        <div style={{ fontSize: 12, color: themeColors.mutedForeground, marginBottom: 4 }}>
                          Closing Date
                        </div>
                        <div style={{ fontSize: 14, fontWeight: 500, color: themeColors.foreground, display: 'flex', alignItems: 'center', gap: 8 }}>
                          <CalendarOutlined />
                          {formatDate(job.closingAt)}
                        </div>
                      </div>
                    )}

                    <div>
                      <div style={{ fontSize: 12, color: themeColors.mutedForeground, marginBottom: 4 }}>
                        Applications
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: themeColors.foreground }}>
                        {job.applicationCount} {job.applicationCount === 1 ? 'application' : 'applications'}
                      </div>
                    </div>
                  </div>
                </Card>

                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                  styles={{ body: { padding: 24 } }}
                >
                  <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12, color: themeColors.foreground }}>
                    Share this job
                  </h4>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Button
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                      }}
                    >
                      Copy Link
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
}
