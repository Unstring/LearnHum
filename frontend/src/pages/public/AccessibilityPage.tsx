import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, Spin } from 'antd';
import { motion } from 'framer-motion';
import { legalApi } from '../../api/legal';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import MarkdownContent from '../../components/common/MarkdownContent';

export default function AccessibilityPage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const { data, isLoading } = useQuery({
    queryKey: ['legal-accessibility'],
    queryFn: () => legalApi.getAccessibility(),
  });

  const page = data?.data;

  if (isLoading) {
    return (
      <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
      <div style={{ background: themeColors.muted, padding: '60px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 style={{ fontSize: 48, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}>
              {page?.title || 'Accessibility Statement'}
            </h1>
            {page && (
              <p style={{ fontSize: 14, color: themeColors.mutedForeground }}>
                Version {page.version} • Effective Date: {new Date(page.effectiveDate).toLocaleDateString()} • Last Updated: {new Date(page.lastReviewedDate).toLocaleDateString()}
              </p>
            )}
          </motion.div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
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
            }}
            styles={{ body: { padding: 48 } }}
          >
            {page?.content ? (
              <MarkdownContent content={page.content} />
            ) : (
              'Loading...'
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
