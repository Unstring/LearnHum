import { useState } from 'react';
import { 
  Table, Button, Space, Tag, Input, Card, Typography, 
  Popconfirm, Avatar 
} from 'antd';
import { SearchOutlined, DeleteOutlined, UserOutlined } from '@ant-design/icons';
import { useUsers, useDeleteUser } from '../../hooks/useUsers';
import type { User } from '../../types';

const { Title } = Typography;

export default function UsersManagement() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);

  const { data, isLoading } = useUsers(page, 20, search);
  const deleteMutation = useDeleteUser();

  const columns = [
    {
      title: 'User',
      key: 'user',
      render: (_: unknown, record: User) => (
        <Space>
          <Avatar src={record.profileImageUrl} icon={<UserOutlined />} />
          <div>
            <div>{record.firstName} {record.lastName}</div>
            <div style={{ fontSize: 12, color: '#999' }}>{record.email}</div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Roles',
      dataIndex: 'roles',
      key: 'roles',
      render: (roles: string[]) => (
        <>
          {roles.map((role) => (
            <Tag color="blue" key={role}>{role}</Tag>
          ))}
        </>
      ),
    },
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      render: (id: string) => <code>{id.substring(0, 8)}...</code>,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: User) => (
        <Space>
          <Popconfirm
            title="Delete user?"
            description="This action cannot be undone."
            onConfirm={() => deleteMutation.mutate(record.id)}
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card>
        <div style={{ marginBottom: 16 }}>
          <Title level={3} style={{ marginBottom: 16 }}>Users Management</Title>
          <Input
            placeholder="Search users..."
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: 300 }}
            allowClear
          />
        </div>

        <Table
          columns={columns}
          dataSource={data?.data || []}
          loading={isLoading}
          rowKey="id"
          pagination={{
            current: page + 1,
            pageSize: 20,
            total: data?.meta.pagination?.totalElements || 0,
            onChange: (p) => setPage(p - 1),
          }}
        />
      </Card>
    </div>
  );
}
