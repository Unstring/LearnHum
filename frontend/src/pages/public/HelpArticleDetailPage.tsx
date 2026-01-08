import { useMemo, useEffect, useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Spin, message } from 'antd';
import {
  ArrowLeftOutlined,
  LikeOutlined,
  DislikeOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { helpApi } from '../../api/help';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

export default function HelpArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const [feedbackGiven, setFeedbackGiven] = useState(false);

  const { data: articleData, isLoading } = useQuery({
    queryKey: ['help-article', slug],
    queryFn: () => helpApi.getArticleBySlug(slug!),
    enabled: !!slug,
  });

  const incrementViewMutation = useMutation({
    mutationFn: () => helpApi.incrementArticleView(slug!),
  });

  const feedbackMutation = useMutation({
    mutationFn: (helpful: boolean) => helpApi.markArticleHelpful(slug!, helpful),
    onSuccess: () => {
      message.success('Thank you for your feedback!');
      setFeedbackGiven(true);
    },
  });

  useEffect(() => {
    if (slug) {
      incrementViewMutation.mutate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const article = articleData?.data;

  if (isLoading) {
    return (
      <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!article) {
    return (
      <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: themeColors.foreground }}>Article not found</h2>
          <Button onClick={() => navigate('/help')}>Back to Help Center</Button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
      {/* Header */}
      <div style={{ background: themeColors.muted, padding: '40px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/help')}
            style={{ marginBottom: 24 }}
          >
            Back to Help Center
          </Button>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ fontSize: 40 }}>{article.icon || '📄'}</div>
              <div>
                <div style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 4 }}>
                  {article.category.name}
                </div>
                <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 0, color: themeColors.foreground, lineHeight: 1.2 }}>
                  {article.title}
                </h1>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: themeColors.mutedForeground }}>
              <span><EyeOutlined /> {article.viewCount} views</span>
              <span>•</span>
              <span>{new Date(article.updatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '60px 24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card
            style={{
              background: themeColors.card,
              border: `1px solid ${themeColors.border}`,
              borderRadius: 12,
              marginBottom: 32,
            }}
            styles={{ body: { padding: 48 } }}
          >
            <div
              style={{
                fontSize: 16,
                lineHeight: 1.8,
                color: themeColors.foreground,
                whiteSpace: 'pre-wrap',
              }}
            >
              {article.content}
            </div>
          </Card>
        </motion.div>

        {/* Feedback Section */}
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
              textAlign: 'center',
            }}
            styles={{ body: { padding: 40 } }}
          >
            <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16, color: themeColors.foreground }}>
              Was this article helpful?
            </h3>
            {feedbackGiven ? (
              <p style={{ fontSize: 16, color: themeColors.mutedForeground }}>
                Thank you for your feedback!
              </p>
            ) : (
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
                <Button
                  size="large"
                  icon={<LikeOutlined />}
                  onClick={() => feedbackMutation.mutate(true)}
                  loading={feedbackMutation.isPending}
                  style={{ minWidth: 120 }}
                >
                  Yes
                </Button>
                <Button
                  size="large"
                  icon={<DislikeOutlined />}
                  onClick={() => feedbackMutation.mutate(false)}
                  loading={feedbackMutation.isPending}
                  style={{ minWidth: 120 }}
                >
                  No
                </Button>
              </div>
            )}
            <div style={{ marginTop: 24, fontSize: 14, color: themeColors.mutedForeground }}>
              {article.helpfulCount} people found this helpful
            </div>
          </Card>
        </motion.div>

        {/* Related Articles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ marginTop: 60 }}
        >
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: themeColors.foreground }}>
            Need more help?
          </h2>
          <Card
            style={{
              background: themeColors.card,
              border: `1px solid ${themeColors.border}`,
              borderRadius: 12,
            }}
            styles={{ body: { padding: 32 } }}
          >
            <p style={{ fontSize: 16, color: themeColors.foreground, marginBottom: 16 }}>
              Can't find what you're looking for? We're here to help.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Button size="large" onClick={() => navigate('/help')}>
                Browse Help Center
              </Button>
              <Button size="large" onClick={() => navigate('/contact')}>
                Contact Support
              </Button>
              <Button size="large" onClick={() => navigate('/forum')}>
                Visit Community Forum
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
