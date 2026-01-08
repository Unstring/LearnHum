import { useMemo, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Tag, Spin, Button } from 'antd';
import {
  EyeOutlined,
  CalendarOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { pressApi } from '../../api/press';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import MarkdownContent from '../../components/common/MarkdownContent';

export default function PressDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const { data, isLoading } = useQuery({
    queryKey: ['press-release', slug],
    queryFn: () => pressApi.getBySlug(slug!),
    enabled: !!slug,
  });

  const incrementViewMutation = useMutation({
    mutationFn: () => pressApi.incrementView(slug!),
  });

  useEffect(() => {
    if (slug) {
      incrementViewMutation.mutate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const release = data?.data;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!release) {
    return (
      <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: themeColors.foreground }}>Press release not found</h2>
          <Button onClick={() => navigate('/press')}>Back to Press</Button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
      {/* Hero Section */}
      <div style={{ background: themeColors.muted, padding: '60px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/press')}
            style={{ marginBottom: 24 }}
          >
            Back to Press
          </Button>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ marginBottom: 16 }}>
              <Tag>{release.category.replace(/_/g, ' ')}</Tag>
            </div>
            <h1 style={{ fontSize: 48, fontWeight: 800, marginBottom: 24, color: themeColors.foreground, lineHeight: 1.2 }}>
              {release.title}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', color: themeColors.mutedForeground }}>
              <span><CalendarOutlined /> {formatDate(release.releaseDate || release.createdAt)}</span>
              <span>•</span>
              <span><EyeOutlined /> {release.viewCount} views</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Featured Image */}
      {release.featuredImageUrl && (
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 0' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img
              src={release.featuredImageUrl}
              alt={release.title}
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: 500,
                objectFit: 'cover',
                borderRadius: 16,
              }}
            />
          </motion.div>
        </div>
      )}

      {/* Content */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card
            style={{
              background: themeColors.card,
              border: `1px solid ${themeColors.border}`,
              borderRadius: 12,
            }}
            styles={{ body: { padding: 48 } }}
          >
            <MarkdownContent content={release.content} />
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
