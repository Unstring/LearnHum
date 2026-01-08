import { useState } from 'react';
import { 
  Table, Button, Space, Tag, Card, Typography, Modal, Form, 
  Input, Select, Popconfirm 
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SafetyOutlined } from '@ant-design/icons';
import { 
  useRoles, 
  usePermissions, 
  useCreateRole, 
  useUpdateRole, 
  useDeleteRole,
  type RoleFormValues 
} from '../../hooks/useRoles';
import type { Role, Permission } from '../../types';

const { Title } = Typography;

export default function RolesManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [form] = Form.useForm();

  const { data: rolesData, isLoading } = useRoles();
  const { data: permissionsData } = usePermissions();
  const createMutation = useCreateRole();
  const updateMutation = useUpdateRole();
  const deleteMutation = useDeleteRole();

  const handleCreate = () => {
    setEditingRole(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (role: Role) => {
    setEditingRole(role);
    form.setFieldsValue({
      name: role.name,
      description: role.description,
      permissionIds: role.permissions.map(p => p.id),
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (values: RoleFormValues) => {
    if (editingRole) {
      updateMutation.mutate({ id: editingRole.id, data: values }, {
        onSuccess: () => {
          setIsModalOpen(false);
          setEditingRole(null);
          form.resetFields();
        }
      });
    } else {
      createMutation.mutate(values, {
        onSuccess: () => {
          setIsModalOpen(false);
          form.resetFields();
        }
      });
    }
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => (
        <Space>
          <SafetyOutlined />
          {name}
        </Space>
      ),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <Tag color={type === 'SYSTEM' ? 'blue' : 'green'}>{type}</Tag>
      ),
    },
    {
      title: 'Permissions',
      dataIndex: 'permissions',
      key: 'permissions',
      render: (permissions: Permission[]) => permissions.length,
    },
    {
      title: 'Status',
      dataIndex: 'active',
      key: 'active',
      render: (active: boolean) => (
        <Tag color={active ? 'green' : 'red'}>
          {active ? 'Active' : 'Inactive'}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: Role) => (
        <Space>
          <Button 
            type="link" 
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            disabled={!record.editable}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete role?"
            description="This action cannot be undone."
            onConfirm={() => deleteMutation.mutate(record.id)}
            disabled={!record.editable}
          >
            <Button 
              type="link" 
              danger 
              icon={<DeleteOutlined />}
              disabled={!record.editable}
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const permissions = permissionsData?.data || [];
  const permissionsByCategory = permissions.reduce((acc: Record<string, Permission[]>, perm: Permission) => {
    const category = perm.category || 'Other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(perm);
    return acc;
  }, {});

  return (
    <div>
      <Card>
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
          <Title level={3} style={{ marginBottom: 0 }}>Roles & Permissions</Title>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={handleCreate}
          >
            Create Role
          </Button>
        </div>

        <Table
          columns={columns}
          dataSource={rolesData?.data || []}
          loading={isLoading}
          rowKey="id"
          pagination={{ pageSize: 20 }}
        />
      </Card>

      <Modal
        title={editingRole ? 'Edit Role' : 'Create Role'}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setEditingRole(null);
          form.resetFields();
        }}
        footer={null}
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: 'Please enter role name' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
          >
            <Input.TextArea rows={2} />
          </Form.Item>

          <Form.Item
            label="Permissions"
            name="permissionIds"
            rules={[{ required: true, message: 'Please select at least one permission' }]}
          >
            <Select
              mode="multiple"
              placeholder="Select permissions"
              style={{ width: '100%' }}
              optionFilterProp="label"
            >
              {Object.entries(permissionsByCategory).map(([category, perms]) => (
                <Select.OptGroup label={category} key={category}>
                  {perms.map((perm: Permission) => (
                    <Select.Option 
                      key={perm.id} 
                      value={perm.id}
                      label={perm.name}
                    >
                      {perm.name} - {perm.description}
                    </Select.Option>
                  ))}
                </Select.OptGroup>
              ))}
            </Select>
          </Form.Item>

          <Form.Item>
            <Space>
              <Button 
                type="primary" 
                htmlType="submit"
                loading={createMutation.isPending || updateMutation.isPending}
              >
                {editingRole ? 'Update' : 'Create'}
              </Button>
              <Button onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
