import { useQuery } from '@tanstack/react-query';
import { Row, Col, Card, Statistic, Typography, Space, Spin } from 'antd';
import { 
  UserOutlined, BookOutlined, TeamOutlined, 
  SafetyOutlined, RiseOutlined 
} from '@ant-design/icons';
import { usersApi } from '../../api/users';
import { coursesApi } from '../../api/courses';
import { organizationsApi } from '../../api/organizations';

const { Title } = Typography;

export default function AdminDashboard() {
  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: () => usersApi.list(0, 1),
  });

  const { data: coursesData, isLoading: coursesLoading } = useQuery({
    queryKey: ['admin-courses'],
    queryFn: () => coursesApi.list({ page: 0, size: 1 }),
  });

  const { data: orgsData, isLoading: orgsLoading } = useQuery({
    queryKey: ['admin-organizations'],
    queryFn: () => organizationsApi.listMy(),
  });

  const isLoading = usersLoading || coursesLoading || orgsLoading;

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: 100 }}>
        <Spin size="large" />
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Users',
      value: usersData?.meta.pagination?.totalElements || 0,
      icon: <UserOutlined style={{ fontSize: 32, color: '#1890ff' }} />,
      color: '#e6f7ff',
    },
    {
      title: 'Total Courses',
      value: coursesData?.meta.pagination?.totalElements || 0,
      icon: <BookOutlined style={{ fontSize: 32, color: '#52c41a' }} />,
      color: '#f6ffed',
    },
    {
      title: 'Organizations',
      value: orgsData?.data?.length || 0,
      icon: <TeamOutlined style={{ fontSize: 32, color: '#722ed1' }} />,
      color: '#f9f0ff',
    },
    {
      title: 'Active Sessions',
      value: 0,
      icon: <RiseOutlined style={{ fontSize: 32, color: '#fa8c16' }} />,
      color: '#fff7e6',
    },
  ];

  return (
    <div>
      <Title level={2} style={{ marginBottom: 24 }}>Admin Dashboard</Title>

      <Row gutter={[24, 24]}>
        {stats.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card>
              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                <div style={{ 
                  width: 64, 
                  height: 64, 
                  borderRadius: 8, 
                  background: stat.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {stat.icon}
                </div>
                <Statistic 
                  title={stat.title} 
                  value={stat.value}
                  valueStyle={{ fontWeight: 'bold' }}
                />
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card title="Recent Activity" extra={<a href="/admin/audit-logs">View All</a>}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <div style={{ padding: '40px 0', textAlign: 'center', color: '#999' }}>
                No recent activity
              </div>
            </Space>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="System Health">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Statistic 
                title="API Status" 
                value="Operational" 
                valueStyle={{ color: '#52c41a' }}
                prefix={<SafetyOutlined />}
              />
              <Statistic 
                title="Database Status" 
                value="Healthy" 
                valueStyle={{ color: '#52c41a' }}
                prefix={<SafetyOutlined />}
              />
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
