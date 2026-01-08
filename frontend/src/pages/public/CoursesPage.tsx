import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import {
  Typography,
  Row,
  Col,
  Card,
  Input,
  Select,
  Slider,
  Button,
  Space,
  Tag,
  Rate,
  Spin,
  Empty,
  Drawer,
  Checkbox,
  Divider,
} from 'antd';
import {
  SearchOutlined,
  FilterOutlined,
  CloseOutlined,
  UserOutlined,
  StarOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { coursesApi, type CourseFilterRequest } from '../../api/courses';
import { categoriesApi } from '../../api/categories';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

const { Title, Paragraph, Text } = Typography;
const { Option } = Select;

export default function CoursesPage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const navigate = useNavigate();

  // Filter state
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [isFree, setIsFree] = useState(false);
  const [minRating, setMinRating] = useState<number | undefined>();
  const [durationRange, setDurationRange] = useState<[number, number]>([0, 600]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<string>('newest');
  const [page, setPage] = useState(0);
  const [mobileFiltersVisible, setMobileFiltersVisible] = useState(false);

  // Fetch categories
  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoriesApi.list(),
  });

  const categories = categoriesData?.data || [];

  // Build filter request
  const filterRequest: CourseFilterRequest = useMemo(() => {
    const request: CourseFilterRequest = {
      page,
      size: 12,
      sortBy: sortBy as any,
      sortDirection: sortBy === 'price' ? 'asc' : 'desc',
    };

    if (search) request.search = search;
    if (selectedCategories.length > 0) request.categories = selectedCategories;
    if (selectedLevels.length > 0) request.levels = selectedLevels as any;
    if (isFree) {
      request.isFree = true;
    } else {
      if (priceRange[0] > 0) request.minPrice = priceRange[0];
      if (priceRange[1] < 500) request.maxPrice = priceRange[1];
    }
    if (minRating) request.minRating = minRating;
    if (durationRange[0] > 0) request.minDuration = durationRange[0];
    if (durationRange[1] < 600) request.maxDuration = durationRange[1];
    if (selectedLanguages.length > 0) request.languages = selectedLanguages;
    if (featuredOnly) request.featuredOnly = true;

    return request;
  }, [
    search,
    selectedCategories,
    selectedLevels,
    priceRange,
    isFree,
    minRating,
    durationRange,
    selectedLanguages,
    featuredOnly,
    sortBy,
    page,
  ]);

  // Fetch courses with filters
  const { data, isLoading } = useQuery({
    queryKey: ['courses-filter', filterRequest],
    queryFn: () => coursesApi.filter(filterRequest),
  });

  const courses = data?.data || [];
  const pagination = data?.meta?.pagination;

  // Count active filters
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (search) count++;
    if (selectedCategories.length > 0) count++;
    if (selectedLevels.length > 0) count++;
    if (isFree || priceRange[0] > 0 || priceRange[1] < 500) count++;
    if (minRating) count++;
    if (durationRange[0] > 0 || durationRange[1] < 600) count++;
    if (selectedLanguages.length > 0) count++;
    if (featuredOnly) count++;
    return count;
  }, [
    search,
    selectedCategories,
    selectedLevels,
    priceRange,
    isFree,
    minRating,
    durationRange,
    selectedLanguages,
    featuredOnly,
  ]);

  // Clear all filters
  const clearAllFilters = () => {
    setSearch('');
    setSelectedCategories([]);
    setSelectedLevels([]);
    setPriceRange([0, 500]);
    setIsFree(false);
    setMinRating(undefined);
    setDurationRange([0, 600]);
    setSelectedLanguages([]);
    setFeaturedOnly(false);
    setSortBy('newest');
    setPage(0);
  };

  // Filter sidebar component
  const FilterSidebar = () => (
    <div style={{ padding: '20px' }}>
      <Space direction="vertical" style={{ width: '100%' }} size="large">
        {/* Search */}
        <div>
          <Text strong style={{ color: themeColors.foreground, display: 'block', marginBottom: 8 }}>
            Search
          </Text>
          <Input
            placeholder="Search courses..."
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
          />
        </div>

        <Divider style={{ margin: '8px 0' }} />

        {/* Categories */}
        <div>
          <Text strong style={{ color: themeColors.foreground, display: 'block', marginBottom: 8 }}>
            Categories
          </Text>
          <Checkbox.Group
            value={selectedCategories}
            onChange={(values) => setSelectedCategories(values as string[])}
            style={{ width: '100%' }}
          >
            <Space direction="vertical" style={{ width: '100%' }}>
              {categories.map((cat: any) => (
                <Checkbox key={cat.slug} value={cat.slug}>
                  {cat.name}
                </Checkbox>
              ))}
            </Space>
          </Checkbox.Group>
        </div>

        <Divider style={{ margin: '8px 0' }} />

        {/* Level */}
        <div>
          <Text strong style={{ color: themeColors.foreground, display: 'block', marginBottom: 8 }}>
            Level
          </Text>
          <Checkbox.Group
            value={selectedLevels}
            onChange={(values) => setSelectedLevels(values as string[])}
            style={{ width: '100%' }}
          >
            <Space direction="vertical" style={{ width: '100%' }}>
              <Checkbox value="BEGINNER">Beginner</Checkbox>
              <Checkbox value="INTERMEDIATE">Intermediate</Checkbox>
              <Checkbox value="ADVANCED">Advanced</Checkbox>
              <Checkbox value="ALL_LEVELS">All Levels</Checkbox>
            </Space>
          </Checkbox.Group>
        </div>

        <Divider style={{ margin: '8px 0' }} />

        {/* Price */}
        <div>
          <Text strong style={{ color: themeColors.foreground, display: 'block', marginBottom: 8 }}>
            Price
          </Text>
          <Checkbox checked={isFree} onChange={(e) => setIsFree(e.target.checked)}>
            Free Courses Only
          </Checkbox>
          {!isFree && (
            <div style={{ marginTop: 16 }}>
              <Slider
                range
                min={0}
                max={500}
                value={priceRange}
                onChange={(value) => setPriceRange(value as [number, number])}
                tooltip={{ formatter: (value) => `$${value}` }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                <Text style={{ color: themeColors.mutedForeground }}>${priceRange[0]}</Text>
                <Text style={{ color: themeColors.mutedForeground }}>${priceRange[1]}</Text>
              </div>
            </div>
          )}
        </div>

        <Divider style={{ margin: '8px 0' }} />

        {/* Rating */}
        <div>
          <Text strong style={{ color: themeColors.foreground, display: 'block', marginBottom: 8 }}>
            Minimum Rating
          </Text>
          <Select
            style={{ width: '100%' }}
            placeholder="Any rating"
            value={minRating}
            onChange={setMinRating}
            allowClear
          >
            <Option value={4.5}>
              <Rate disabled defaultValue={4.5} style={{ fontSize: 14 }} /> & up
            </Option>
            <Option value={4.0}>
              <Rate disabled defaultValue={4} style={{ fontSize: 14 }} /> & up
            </Option>
            <Option value={3.5}>
              <Rate disabled defaultValue={3.5} style={{ fontSize: 14 }} /> & up
            </Option>
            <Option value={3.0}>
              <Rate disabled defaultValue={3} style={{ fontSize: 14 }} /> & up
            </Option>
          </Select>
        </div>

        <Divider style={{ margin: '8px 0' }} />

        {/* Duration */}
        <div>
          <Text strong style={{ color: themeColors.foreground, display: 'block', marginBottom: 8 }}>
            Duration (minutes)
          </Text>
          <Slider
            range
            min={0}
            max={600}
            step={30}
            value={durationRange}
            onChange={(value) => setDurationRange(value as [number, number])}
            tooltip={{ formatter: (value) => `${value}m` }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            <Text style={{ color: themeColors.mutedForeground }}>{durationRange[0]}m</Text>
            <Text style={{ color: themeColors.mutedForeground }}>{durationRange[1]}m</Text>
          </div>
        </div>

        <Divider style={{ margin: '8px 0' }} />

        {/* Language */}
        <div>
          <Text strong style={{ color: themeColors.foreground, display: 'block', marginBottom: 8 }}>
            Language
          </Text>
          <Checkbox.Group
            value={selectedLanguages}
            onChange={(values) => setSelectedLanguages(values as string[])}
            style={{ width: '100%' }}
          >
            <Space direction="vertical" style={{ width: '100%' }}>
              <Checkbox value="en">English</Checkbox>
              <Checkbox value="es">Spanish</Checkbox>
              <Checkbox value="fr">French</Checkbox>
              <Checkbox value="de">German</Checkbox>
              <Checkbox value="zh">Chinese</Checkbox>
            </Space>
          </Checkbox.Group>
        </div>

        <Divider style={{ margin: '8px 0' }} />

        {/* Featured */}
        <div>
          <Checkbox checked={featuredOnly} onChange={(e) => setFeaturedOnly(e.target.checked)}>
            <Text strong style={{ color: themeColors.foreground }}>
              Featured Courses Only
            </Text>
          </Checkbox>
        </div>

        {/* Clear filters */}
        {activeFiltersCount > 0 && (
          <>
            <Divider style={{ margin: '8px 0' }} />
            <Button type="default" danger icon={<CloseOutlined />} onClick={clearAllFilters} block>
              Clear All Filters ({activeFiltersCount})
            </Button>
          </>
        )}
      </Space>
    </div>
  );

  return (
    <div
      style={{
        background: themeColors.background,
        minHeight: 'calc(100vh - 64px)',
      }}
    >
      {/* Header */}
      <div
        style={{
          background: themeColors.card,
          borderBottom: `1px solid ${themeColors.border}`,
          padding: '40px 20px',
        }}
      >
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Title level={1} style={{ color: themeColors.foreground, marginBottom: 8 }}>
              Explore Courses
            </Title>
            <Paragraph style={{ fontSize: 16, color: themeColors.mutedForeground, marginBottom: 0 }}>
              Discover thousands of courses to advance your career
            </Paragraph>
          </motion.div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '24px 20px' }}>
        <Row gutter={24}>
          {/* Desktop filters sidebar */}
          <Col xs={0} lg={6}>
            <Card
              style={{
                background: themeColors.card,
                borderColor: themeColors.border,
                position: 'sticky',
                top: 80,
              }}
            >
              <FilterSidebar />
            </Card>
          </Col>

          {/* Courses grid */}
          <Col xs={24} lg={18}>
            {/* Toolbar */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 24,
                flexWrap: 'wrap',
                gap: 16,
              }}
            >
              <div>
                <Text style={{ color: themeColors.foreground, fontSize: 16 }}>
                  {pagination?.totalElements || 0} courses found
                </Text>
                {activeFiltersCount > 0 && (
                  <Tag color="blue" style={{ marginLeft: 12 }}>
                    {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} active
                  </Tag>
                )}
              </div>

              <Space>
                {/* Mobile filter button */}
                <Button
                  icon={<FilterOutlined />}
                  onClick={() => setMobileFiltersVisible(true)}
                  style={{ display: 'none' }}
                  className="mobile-filter-btn"
                >
                  Filters
                </Button>

                {/* Sort */}
                <Select
                  value={sortBy}
                  onChange={setSortBy}
                  style={{ width: 180 }}
                  placeholder="Sort by"
                >
                  <Option value="newest">Newest First</Option>
                  <Option value="popularity">Most Popular</Option>
                  <Option value="rating">Highest Rated</Option>
                  <Option value="price">Price: Low to High</Option>
                  <Option value="title">Title: A to Z</Option>
                </Select>
              </Space>
            </div>

            {/* Active filters tags */}
            {activeFiltersCount > 0 && (
              <div style={{ marginBottom: 16 }}>
                <Space wrap>
                  {search && (
                    <Tag closable onClose={() => setSearch('')} color="blue">
                      Search: {search}
                    </Tag>
                  )}
                  {selectedCategories.map((cat) => (
                    <Tag
                      key={cat}
                      closable
                      onClose={() =>
                        setSelectedCategories(selectedCategories.filter((c) => c !== cat))
                      }
                      color="blue"
                    >
                      {categories.find((c: any) => c.slug === cat)?.name || cat}
                    </Tag>
                  ))}
                  {selectedLevels.map((level) => (
                    <Tag
                      key={level}
                      closable
                      onClose={() => setSelectedLevels(selectedLevels.filter((l) => l !== level))}
                      color="blue"
                    >
                      {level}
                    </Tag>
                  ))}
                  {isFree && (
                    <Tag closable onClose={() => setIsFree(false)} color="blue">
                      Free Only
                    </Tag>
                  )}
                  {minRating && (
                    <Tag closable onClose={() => setMinRating(undefined)} color="blue">
                      Rating: {minRating}+ stars
                    </Tag>
                  )}
                  {featuredOnly && (
                    <Tag closable onClose={() => setFeaturedOnly(false)} color="blue">
                      Featured Only
                    </Tag>
                  )}
                </Space>
              </div>
            )}

            {/* Loading state */}
            {isLoading && (
              <div style={{ textAlign: 'center', padding: '60px 0' }}>
                <Spin size="large" />
              </div>
            )}

            {/* Empty state */}
            {!isLoading && courses.length === 0 && (
              <Empty description="No courses found" style={{ padding: '60px 0' }}>
                <Button type="primary" onClick={clearAllFilters}>
                  Clear Filters
                </Button>
              </Empty>
            )}

            {/* Courses grid */}
            {!isLoading && courses.length > 0 && (
              <>
                <Row gutter={[24, 24]}>
                  {courses.map((course: any) => (
                    <Col xs={24} sm={12} xl={8} key={course.id}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        whileHover={{ y: -4 }}
                      >
                        <Card
                          hoverable
                          cover={
                            <div
                              style={{
                                height: 180,
                                background: course.thumbnailUrl
                                  ? `url(${course.thumbnailUrl}) center/cover`
                                  : themeColors.muted,
                                position: 'relative',
                              }}
                            >
                              {course.featured && (
                                <Tag
                                  color="gold"
                                  style={{ position: 'absolute', top: 12, right: 12 }}
                                >
                                  Featured
                                </Tag>
                              )}
                            </div>
                          }
                          style={{
                            background: themeColors.card,
                            borderColor: themeColors.border,
                            height: '100%',
                          }}
                          onClick={() => navigate(`/courses/${course.slug}`)}
                        >
                          <div style={{ marginBottom: 12 }}>
                            <Text
                              strong
                              style={{
                                color: themeColors.foreground,
                                fontSize: 16,
                                display: 'block',
                                marginBottom: 8,
                              }}
                            >
                              {course.title}
                            </Text>
                            <Text
                              style={{
                                color: themeColors.mutedForeground,
                                fontSize: 14,
                                display: 'block',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {course.shortDescription}
                            </Text>
                          </div>

                          <Space direction="vertical" style={{ width: '100%' }} size="small">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <UserOutlined style={{ color: themeColors.mutedForeground }} />
                              <Text style={{ color: themeColors.mutedForeground, fontSize: 13 }}>
                                {course.instructor.firstName} {course.instructor.lastName}
                              </Text>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <StarOutlined style={{ color: '#faad14' }} />
                                <Text style={{ color: themeColors.foreground }}>
                                  {course.averageRating.toFixed(1)}
                                </Text>
                                <Text style={{ color: themeColors.mutedForeground, fontSize: 12 }}>
                                  ({course.totalRatings})
                                </Text>
                              </div>

                              {course.durationMinutes > 0 && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                  <ClockCircleOutlined
                                    style={{ color: themeColors.mutedForeground }}
                                  />
                                  <Text style={{ color: themeColors.mutedForeground, fontSize: 13 }}>
                                    {Math.floor(course.durationMinutes / 60)}h{' '}
                                    {course.durationMinutes % 60}m
                                  </Text>
                                </div>
                              )}
                            </div>

                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginTop: 8,
                                paddingTop: 12,
                                borderTop: `1px solid ${themeColors.border}`,
                              }}
                            >
                              <Tag color="blue">{course.level}</Tag>
                              <Text
                                strong
                                style={{
                                  color: themeColors.primary,
                                  fontSize: 18,
                                }}
                              >
                                {course.pricingType === 'FREE'
                                  ? 'Free'
                                  : `$${course.discountPrice || course.price}`}
                              </Text>
                            </div>
                          </Space>
                        </Card>
                      </motion.div>
                    </Col>
                  ))}
                </Row>

                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                  <div style={{ textAlign: 'center', marginTop: 40 }}>
                    <Space size="large">
                      <Button
                        disabled={!pagination.hasPrevious}
                        onClick={() => setPage(page - 1)}
                        size="large"
                      >
                        Previous
                      </Button>
                      <Text style={{ color: themeColors.foreground, fontSize: 16 }}>
                        Page {pagination.page + 1} of {pagination.totalPages}
                      </Text>
                      <Button
                        disabled={!pagination.hasNext}
                        onClick={() => setPage(page + 1)}
                        size="large"
                      >
                        Next
                      </Button>
                    </Space>
                  </div>
                )}
              </>
            )}
          </Col>
        </Row>
      </div>

      {/* Mobile filters drawer */}
      <Drawer
        title="Filters"
        placement="left"
        onClose={() => setMobileFiltersVisible(false)}
        open={mobileFiltersVisible}
        width={300}
      >
        <FilterSidebar />
      </Drawer>

      <style>{`
        @media (max-width: 991px) {
          .mobile-filter-btn {
            display: inline-flex !important;
          }
        }
      `}</style>
    </div>
  );
}
