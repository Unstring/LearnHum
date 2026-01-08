import { Card, Row, Col, Button, Typography } from 'antd';
import {
  BookOutlined,
  SearchOutlined,
  TrophyOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { ThemeColors } from '../../types';

const { Title } = Typography;

interface QuickActionsProps {
  themeColors: ThemeColors;
}

export default function QuickActions({ themeColors }: QuickActionsProps) {
  const navigate = useNavigate();

  const actions = [
    {
      icon: <SearchOutlined style={{ fontSize: 24 }} />,
      title: 'Browse Courses',
      description: 'Explore new courses',
      color: '#1890ff',
      onClick: () => navigate('/courses'),
    },
    {
      icon: <BookOutlined style={{ fontSize: 24 }} />,
      title: 'My Enrollments',
      description: 'Continue learning',
      color: '#52c41a',
      onClick: () => navigate('/my-enrollments'),
    },
    {
      icon: <TrophyOutlined style={{ fontSize: 24 }} />,
      title: 'Achievements',
      description: 'View certificates',
      color: '#faad14',
      onClick: () => navigate('/achievements'),
    },
    {
      icon: <TeamOutlined style={{ fontSize: 24 }} />,
      title: 'Organizations',
      description: 'Manage teams',
      color: '#722ed1',
      onClick: () => navigate('/organizations'),
    },
  ];

  return (
    <Card
      style={{
        background: themeColors.card,
        borderColor: themeColors.cardBorder,
        borderRadius: 8,
      }}
    >
      <Title level={4} style={{ marginBottom: 16, color: themeColors.foreground }}>
        Quick Actions
      </Title>
      <Row gutter={[16, 16]}>
        {actions.map((action, index) => (
          <Col xs={12} sm={6} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Button
                type="text"
                onClick={action.onClick}
                style={{
                  width: '100%',
                  height: 'auto',
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                  background: themeColors.muted,
                  borderRadius: 8,
                }}
              >
                <div style={{ color: action.color }}>{action.icon}</div>
                <div style={{ color: themeColors.foreground, fontWeight: 600 }}>
                  {action.title}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: themeColors.mutedForeground,
                  }}
                >
                  {action.description}
                </div>
              </Button>
            </motion.div>
          </Col>
        ))}
      </Row>
    </Card>
  );
}
