import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Row, Col, Card, Button, List, Typography, Space, Tag, Spin } from 'antd';
import { CheckOutlined, StarFilled } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { subscriptionsApi, type SubscriptionPlanResponse } from '../../api/subscriptions';
import { getThemeColors, colors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';

const { Title, Text, Paragraph } = Typography;

export default function PricingPage() {
  const navigate = useNavigate();
  const { actualTheme } = useThemeStore();
  const { isAuthenticated } = useAuthStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const { data, isLoading } = useQuery({
    queryKey: ['subscription-plans'],
    queryFn: () => subscriptionsApi.listPlans(),
  });

  const plans = data?.data || [];

  const handleSubscribe = (planId: string) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    // Navigate to subscription flow
    navigate(`/subscribe/${planId}`);
  };

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: 100, background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)', padding: '80px 24px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 60 }}
        >
          <Title level={1} style={{ fontSize: 48, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}>
            Choose Your Plan
          </Title>
          <Paragraph style={{ fontSize: 20, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}>
            Start learning today with our flexible subscription plans
          </Paragraph>
        </motion.div>

        <Row gutter={[32, 32]} justify="center">
          {plans.map((plan: SubscriptionPlanResponse, index: number) => (
            <Col xs={24} sm={12} lg={8} key={plan.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    borderColor: plan.featured ? colors.blue.primary : themeColors.cardBorder,
                    borderWidth: plan.featured ? 2 : 1,
                    borderRadius: 8,
                    height: '100%',
                    position: 'relative',
                    overflow: 'visible',
                  }}
                >
                  {plan.featured && (
                    <Tag
                      color="blue"
                      style={{
                        position: 'absolute',
                        top: -12,
                        right: 24,
                        fontSize: 12,
                        fontWeight: 600,
                        padding: '4px 12px',
                      }}
                    >
                      <StarFilled /> MOST POPULAR
                    </Tag>
                  )}

                  <Space direction="vertical" size="large" style={{ width: '100%' }}>
                    <div style={{ textAlign: 'center' }}>
                      <Title level={3} style={{ marginBottom: 8, color: themeColors.foreground }}>
                        {plan.name}
                      </Title>
                      <Paragraph style={{ color: themeColors.mutedForeground, marginBottom: 24 }}>
                        {plan.description}
                      </Paragraph>

                      <div style={{ marginBottom: 24 }}>
                        <Title level={1} style={{ fontSize: 48, marginBottom: 0, color: themeColors.foreground }}>
                          ${plan.price}
                        </Title>
                        <Text style={{ color: themeColors.mutedForeground }}>
                          per {plan.durationDays === 365 ? 'year' : 'month'}
                        </Text>
                      </div>

                      {plan.trialDays > 0 && (
                        <Tag color="green" style={{ marginBottom: 16 }}>
                          {plan.trialDays}-day free trial
                        </Tag>
                      )}
                    </div>

                    <Button
                      type={plan.featured ? 'primary' : 'default'}
                      size="large"
                      block
                      onClick={() => handleSubscribe(plan.id)}
                      style={{
                        height: 48,
                        fontSize: 16,
                        fontWeight: 600,
                        borderRadius: 8,
                      }}
                    >
                      Get Started
                    </Button>

                    <List
                      dataSource={plan.features}
                      renderItem={(feature: string) => (
                        <List.Item style={{ border: 'none', padding: '8px 0' }}>
                          <Space>
                            <CheckOutlined style={{ color: colors.green.primary, fontSize: 16 }} />
                            <Text style={{ color: themeColors.foreground }}>{feature}</Text>
                          </Space>
                        </List.Item>
                      )}
                    />
                  </Space>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ textAlign: 'center', marginTop: 60 }}
        >
          <Paragraph style={{ fontSize: 16, color: themeColors.mutedForeground }}>
            All plans include access to our learning platform, progress tracking, and certificates of completion.
          </Paragraph>
          <Paragraph style={{ fontSize: 14, color: themeColors.mutedForeground }}>
            Need help choosing? <a href="/contact" style={{ color: colors.blue.primary }}>Contact us</a>
          </Paragraph>
        </motion.div>
      </div>
    </div>
  );
}
