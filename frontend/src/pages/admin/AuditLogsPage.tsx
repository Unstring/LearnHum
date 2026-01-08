import { useState } from 'react';
import { 
  Table, Card, Typography, Tag, Space, DatePicker, Input, Select 
} from 'antd';
import { SearchOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { useAuditLogs } from '../../hooks/useAudit';
import type { AuditLog } from '../../types';
import dayjs from 'dayjs';

const { Title } = Typography;
const { RangePicker } = DatePicker;

export default function AuditLogsPage() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [action, setAction] = useState('');
  const [dateRange, setDateRange] = useState<[string, string] | null>(null);

  const { data, isLoading } = useAuditLogs(page, 20, {
    actorEmail: search || undefined,
    action: action || undefined,
    startDate: dateRange?.[0],
    endDate: dateRange?.[1],
  });

  const columns = [
    {
      title: 'Timestamp',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => dayjs(date).format('YYYY-MM-DD HH:mm:ss'),
      width: 180,
    },
    {
      title: 'Actor',
      key: 'actor',
      render: (_: unknown, record: AuditLog) => (
        <div>
          <div>{record.actorName || 'Unknown'}</div>
          <div style={{ fontSize: 12, color: '#999' }}>{record.actorEmail}</div>
        </div>
      ),
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
      render: (action: string) => <Tag color="blue">{action}</Tag>,
    },
    {
      title: 'Resource',
      key: 'resource',
      render: (_: unknown, record: AuditLog) => (
        <div>
          <div>{record.resourceType}</div>
          {record.resourceName && (
            <div style={{ fontSize: 12, color: '#999' }}>{record.resourceName}</div>
          )}
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'success',
      key: 'success',
      render: (success: boolean) => (
        <Tag color={success ? 'green' : 'red'} icon={success ? <CheckCircleOutlined /> : <CloseCircleOutlined />}>
          {success ? 'Success' : 'Failed'}
        </Tag>
      ),
    },
    {
      title: 'IP Address',
      dataIndex: 'ipAddress',
      key: 'ipAddress',
      render: (ip: string) => <code>{ip}</code>,
    },
  ];

  return (
    <div>
      <Card>
        <Title level={3} style={{ marginBottom: 16 }}>Audit Logs</Title>

        <Space style={{ marginBottom: 16 }} wrap>
          <Input
            placeholder="Search by email..."
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: 250 }}
            allowClear
          />

          <Select
            placeholder="Filter by action"
            style={{ width: 200 }}
            value={action || undefined}
            onChange={setAction}
            allowClear
          >
            <Select.Option value="LOGIN">Login</Select.Option>
            <Select.Option value="LOGOUT">Logout</Select.Option>
            <Select.Option value="CREATE">Create</Select.Option>
            <Select.Option value="UPDATE">Update</Select.Option>
            <Select.Option value="DELETE">Delete</Select.Option>
          </Select>

          <RangePicker
            onChange={(dates) => {
              if (dates) {
                setDateRange([
                  dates[0]!.format('YYYY-MM-DD'),
                  dates[1]!.format('YYYY-MM-DD'),
                ]);
              } else {
                setDateRange(null);
              }
            }}
          />
        </Space>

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
          expandable={{
            expandedRowRender: (record: AuditLog) => (
              <div style={{ padding: 16, background: '#fafafa' }}>
                <Space direction="vertical" style={{ width: '100%' }}>
                  {record.description && (
                    <div>
                      <strong>Description:</strong> {record.description}
                    </div>
                  )}
                  {record.changes && (
                    <div>
                      <strong>Changes:</strong>
                      <pre style={{ marginTop: 8, padding: 8, background: '#fff', borderRadius: 4 }}>
                        {record.changes}
                      </pre>
                    </div>
                  )}
                  {record.errorMessage && (
                    <div>
                      <strong>Error:</strong> <span style={{ color: 'red' }}>{record.errorMessage}</span>
                    </div>
                  )}
                </Space>
              </div>
            ),
          }}
        />
      </Card>
    </div>
  );
}
