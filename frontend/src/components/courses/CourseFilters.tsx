import { Row, Col, Input, Select, Card } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { ThemeColors } from '../../types';

const { Option } = Select;

interface CourseFiltersProps {
  search: string;
  level: string;
  onSearchChange: (value: string) => void;
  onLevelChange: (value: string) => void;
  themeColors: ThemeColors;
}

export default function CourseFilters({
  search,
  level,
  onSearchChange,
  onLevelChange,
  themeColors,
}: CourseFiltersProps) {
  return (
    <Card
      style={{
        marginBottom: 30,
        background: themeColors.card,
        borderColor: themeColors.cardBorder,
        borderRadius: 8,
      }}
    >
      <Row gutter={[16, 16]}>
        <Col xs={24} md={16}>
          <Input
            size="large"
            placeholder="Search courses..."
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            allowClear
            style={{
              borderRadius: 8,
            }}
          />
        </Col>
        <Col xs={24} md={8}>
          <Select
            size="large"
            placeholder="Filter by level"
            style={{ width: '100%' }}
            value={level || undefined}
            onChange={onLevelChange}
            allowClear
          >
            <Option value="BEGINNER">Beginner</Option>
            <Option value="INTERMEDIATE">Intermediate</Option>
            <Option value="ADVANCED">Advanced</Option>
            <Option value="ALL_LEVELS">All Levels</Option>
          </Select>
        </Col>
      </Row>
    </Card>
  );
}
