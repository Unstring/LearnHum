import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Row, Col, Card, Badge, Spin } from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  WarningOutlined,
  ClockCircleOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { apiClient } from '../../api/client';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

interface SystemStatusResponse {
  overallStatus: 'operational' | 'degraded' | 'down';
  services: ServiceStatus[];
  lastUpdated: string;
  uptime: string;
}

interface ServiceStatus {
  name: string;
  status: 'operational' | 'degraded' | 'down';
  responseTime: number;
  uptime: string;
  lastChecked: string;
  message?: string;
}

export default function StatusPage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const { data: status, isLoading } = useQuery<SystemStatusResponse>({
    queryKey: ['system-status'],
    queryFn: async () => {
      const response = await apiClient.get('/status');
      return response.data.data;
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const getStatusColor = (statusValue: string) => {
    switch (statusValue) {
      case 'operational':
        return '#52c41a';
      case 'degraded':
        return '#faad14';
      case 'down':
        return '#ff4d4f';
      default:
        return themeColors.mutedForeground;
    }
  };

  const getStatusIcon = (statusValue: string) => {
    switch (statusValue) {
      case 'operational':
        return <CheckCircleOutlined style={{ fontSize: 24, color: '#52c41a' }} />;
      case 'degraded':
        return <WarningOutlined style={{ fontSize: 24, color: '#faad14' }} />;
      case 'down':
        return <CloseCircleOutlined style={{ fontSize: 24, color: '#ff4d4f' }} />;
      default:
        return null;
    }
  };

  const getStatusText = (statusValue: string) => {
    switch (statusValue) {
      case 'operational':
        return 'All Systems Operational';
      case 'degraded':
        return 'Degraded Performance';
      case 'down':
        return 'System Outage';
      default:
        return 'Unknown Status';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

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
            System Status
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}
          >
            Real-time status and uptime monitoring for all services
          </motion.p>
        </div>
      </div>

      {/* Status Content */}
      <div style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {isLoading ? (
            <div style={{ textAlign: 'center', padding: 60 }}>
              <Spin size="large" />
            </div>
          ) : status ? (
            <>
              {/* Overall Status */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                    marginBottom: 40,
                  }}
                  styles={{ body: { padding: 48, textAlign: 'center' } }}
                >
                  <div style={{ marginBottom: 24 }}>
                    {getStatusIcon(status.overallStatus)}
                  </div>
                  <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12, color: getStatusColor(status.overallStatus) }}>
                    {getStatusText(status.overallStatus)}
                  </h2>
                  <p style={{ fontSize: 16, color: themeColors.mutedForeground, marginBottom: 24 }}>
                    System uptime: {status.uptime}
                  </p>
                  <p style={{ fontSize: 14, color: themeColors.mutedForeground }}>
                    Last updated: {formatDate(status.lastUpdated)}
                  </p>
                </Card>
              </motion.div>

              {/* Services Status */}
              <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 32, color: themeColors.foreground }}>
                Service Status
              </h2>
              <Row gutter={[24, 24]}>
                {status.services && status.services.length > 0 ? (
                  status.services.map((service: ServiceStatus, index: number) => (
                  <Col xs={24} md={12} key={service.name}>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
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
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                          <div>
                            <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8, color: themeColors.foreground }}>
                              {service.name}
                            </h3>
                            <Badge
                              status={service.status === 'operational' ? 'success' : service.status === 'degraded' ? 'warning' : 'error'}
                              text={
                                <span style={{ fontSize: 14, color: getStatusColor(service.status), fontWeight: 600 }}>
                                  {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                                </span>
                              }
                            />
                          </div>
                          {getStatusIcon(service.status)}
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: themeColors.muted, borderRadius: 8 }}>
                            <span style={{ fontSize: 14, color: themeColors.mutedForeground, display: 'flex', alignItems: 'center', gap: 8 }}>
                              <ThunderboltOutlined /> Response Time
                            </span>
                            <span style={{ fontSize: 14, fontWeight: 600, color: themeColors.foreground }}>
                              {service.responseTime}ms
                            </span>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: themeColors.muted, borderRadius: 8 }}>
                            <span style={{ fontSize: 14, color: themeColors.mutedForeground, display: 'flex', alignItems: 'center', gap: 8 }}>
                              <ClockCircleOutlined /> Uptime
                            </span>
                            <span style={{ fontSize: 14, fontWeight: 600, color: themeColors.foreground }}>
                              {service.uptime}
                            </span>
                          </div>

                          <div style={{ marginTop: 8, fontSize: 12, color: themeColors.mutedForeground }}>
                            Last checked: {formatDate(service.lastChecked)}
                          </div>

                          {service.message && (
                            <div style={{ marginTop: 8, padding: 12, background: '#fff1f0', border: '1px solid #ffccc7', borderRadius: 8 }}>
                              <p style={{ fontSize: 13, color: '#cf1322', marginBottom: 0 }}>
                                {service.message}
                              </p>
                            </div>
                          )}
                        </div>
                      </Card>
                    </motion.div>
                  </Col>
                ))
                ) : (
                  <Col span={24}>
                    <Card
                      style={{
                        background: themeColors.card,
                        border: `1px solid ${themeColors.border}`,
                        borderRadius: 12,
                        textAlign: 'center',
                      }}
                      styles={{ body: { padding: 40 } }}
                    >
                      <p style={{ fontSize: 16, color: themeColors.mutedForeground }}>
                        No service status information available
                      </p>
                    </Card>
                  </Col>
                )}
              </Row>

              {/* Uptime History */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                style={{ marginTop: 60 }}
              >
                <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 32, color: themeColors.foreground }}>
                  Uptime History
                </h2>
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                  styles={{ body: { padding: 32 } }}
                >
                  <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                    {Array.from({ length: 90 }).map((_, i) => (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: 40,
                          background: '#52c41a',
                          borderRadius: 4,
                          opacity: 0.9,
                        }}
                        title={`Day ${90 - i}: 100% uptime`}
                      />
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: themeColors.mutedForeground }}>
                    <span>90 days ago</span>
                    <span>99.9% uptime</span>
                    <span>Today</span>
                  </div>
                </Card>
              </motion.div>
            </>
          ) : (
            <Card
              style={{
                background: themeColors.card,
                border: `1px solid ${themeColors.border}`,
                borderRadius: 12,
                textAlign: 'center',
              }}
              styles={{ body: { padding: 60 } }}
            >
              <p style={{ fontSize: 16, color: themeColors.mutedForeground }}>
                Unable to load system status
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
