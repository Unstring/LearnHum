import { Row, Col, Empty, Spin } from 'antd';
import CourseCard from './CourseCard';
import type { CourseResponse } from '../../api/courses';
import type { ThemeColors } from '../../types';

interface CourseGridProps {
  courses: CourseResponse[];
  loading?: boolean;
  themeColors: ThemeColors;
}

export default function CourseGrid({ courses, loading = false, themeColors }: CourseGridProps) {
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: 60 }}>
        <Spin size="large" />
      </div>
    );
  }

  if (courses.length === 0) {
    return <Empty description="No courses found" />;
  }

  return (
    <Row gutter={[24, 24]}>
      {courses.map((course, index) => (
        <Col xs={24} sm={12} lg={8} xl={6} key={course.id}>
          <CourseCard course={course} index={index} themeColors={themeColors} />
        </Col>
      ))}
    </Row>
  );
}
