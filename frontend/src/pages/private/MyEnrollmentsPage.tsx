import { Card, Row, Col, Progress, Typography, Space, Button, Empty, Spin, Tag } from 'antd';
import { PlayCircleOutlined, ClockCircleOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useEnrollments } from '../../hooks/useEnrollments';
import type { EnrollmentResponse } from '../../api/enrollments';

const { Title, Text } = Typography;

export default function MyEnrollmentsPage() {
  const navigate = useNavigate();

  const { data, isLoading } = useEnrollments();

  const enrollments = data?.data || [];

  const getStatusColor = (status: EnrollmentResponse['status']) => {
    switch (status) {
      case 'ACTIVE': return 'blue';
      case 'COMPLETED': return 'green';
      case 'EXPIRED': return 'red';
      case 'REFUNDED': return 'orange';
      default: return 'default';
    }
  };

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: 100 }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ marginBottom: 24 }}>
        <Title level={2}>My Enrollments</Title>
        <Text type="secondary">Continue learning from where you left off</Text>
      </div>

      {enrollments.length === 0 ? (
        <Card>
          <Empty 
            description="No enrollments yet"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Button type="primary" onClick={() => navigate('/courses')}>
              Browse Courses
            </Button>
          </Empty>
        </Card>
      ) : (
        <Row gutter={[24, 24]}>
          {enrollments.map((enrollment: EnrollmentResponse) => (
            <Col xs={24} md={12} lg={8} key={enrollment.id}>
              <Card
                hoverable
                cover={
                  <div style={{ 
                    height: 160, 
                    background: enrollment.courseThumbnail 
                      ? `url(${enrollment.courseThumbnail}) center/cover` 
                      : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    position: 'relative'
                  }}>
                    <Tag 
                      color={getStatusColor(enrollment.status)} 
                      style={{ position: 'absolute', top: 10, right: 10 }}
                    >
                      {enrollment.status}
                    </Tag>
                  </div>
                }
              >
                <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                  <div>
                    <Title level={5} style={{ marginBottom: 8 }}>
                      {enrollment.courseTitle}
                    </Title>
                    <Text type="secondary">
                      Enrolled: {new Date(enrollment.enrolledAt).toLocaleDateString()}
                    </Text>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <Text>Progress</Text>
                      <Text strong>{enrollment.progressPercentage}%</Text>
                    </div>
                    <Progress 
                      percent={enrollment.progressPercentage} 
                      status={enrollment.status === 'COMPLETED' ? 'success' : 'active'}
                      showInfo={false}
                    />
                  </div>

                  {enrollment.status === 'COMPLETED' && enrollment.completedAt && (
                    <Space>
                      <CheckCircleOutlined style={{ color: '#52c41a' }} />
                      <Text type="secondary">
                        Completed: {new Date(enrollment.completedAt).toLocaleDateString()}
                      </Text>
                    </Space>
                  )}

                  {enrollment.expiresAt && enrollment.status === 'ACTIVE' && (
                    <Space>
                      <ClockCircleOutlined />
                      <Text type="secondary">
                        Expires: {new Date(enrollment.expiresAt).toLocaleDateString()}
                      </Text>
                    </Space>
                  )}

                  <Button 
                    type="primary" 
                    block 
                    icon={<PlayCircleOutlined />}
                    onClick={() => navigate(`/courses/${enrollment.courseId}`)}
                  >
                    {enrollment.progressPercentage === 0 ? 'Start Learning' : 'Continue Learning'}
                  </Button>
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}
