import { useMemo, useState } from 'react';
import { Row, Col, Card, Menu, Button, Spin, Alert } from 'antd';
import {
  BookOutlined,
  ApiOutlined,
  CodeOutlined,
  RocketOutlined,
  SafetyOutlined,
  ThunderboltOutlined,
  DatabaseOutlined,
  CloudOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import ReactMarkdown from 'react-markdown';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import { docsApi } from '../../api/docs';

export default function DocsPage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const navigate = useNavigate();
  const [selectedSection, setSelectedSection] = useState('getting-started');

  // Fetch all documentation sections
  const { data: sections, isLoading, error } = useQuery({
    queryKey: ['documentation'],
    queryFn: docsApi.getAllSections,
  });

  // Get current section content
  const currentSection = sections?.find(s => s.sectionKey === selectedSection);

  const iconMap: Record<string, React.ReactNode> = {
    'RocketOutlined': <RocketOutlined />,
    'ApiOutlined': <ApiOutlined />,
    'SafetyOutlined': <SafetyOutlined />,
    'CloudOutlined': <CloudOutlined />,
    'DatabaseOutlined': <DatabaseOutlined />,
    'ThunderboltOutlined': <ThunderboltOutlined />,
  };

  if (isLoading) {
    return (
      <div style={{ 
        background: themeColors.background, 
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        background: themeColors.background, 
        minHeight: 'calc(100vh - 64px)',
        padding: '60px 24px'
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <Alert
            message="Error Loading Documentation"
            description="Unable to load documentation. Please try again later."
            type="error"
            showIcon
          />
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
      {/* Hero Section */}
      <div style={{ background: themeColors.muted, padding: '80px 24px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', textAlign: 'center' }}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: 56, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}
          >
            Documentation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto 40px' }}
          >
            Complete guides and API reference for developers
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Button size="large" type="primary" icon={<BookOutlined />} onClick={() => navigate('/help')}>
              Help Center
            </Button>
            <Button size="large" icon={<ApiOutlined />} onClick={() => navigate('/api')}>
              API Reference
            </Button>
            <Button size="large" icon={<CodeOutlined />} onClick={() => window.open('http://localhost:8080/swagger-ui.html', '_blank')}>
              Swagger UI
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <Row gutter={[32, 32]}>
            {/* Sidebar */}
            <Col xs={24} lg={6}>
              <Card
                style={{
                  background: themeColors.card,
                  border: `1px solid ${themeColors.border}`,
                  borderRadius: 12,
                  position: 'sticky',
                  top: 80,
                }}
                styles={{ body: { padding: 0 } }}
              >
                <Menu
                  mode="inline"
                  selectedKeys={[selectedSection]}
                  onClick={({ key }) => setSelectedSection(key)}
                  style={{ background: 'transparent', border: 'none' }}
                  items={sections?.map(section => ({
                    key: section.sectionKey,
                    icon: iconMap[section.icon] || <BookOutlined />,
                    label: section.title,
                  }))}
                />
              </Card>
            </Col>

            {/* Main Content */}
            <Col xs={24} lg={18}>
              {currentSection && (
                <motion.div
                  key={selectedSection}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Card
                    style={{
                      background: themeColors.card,
                      border: `1px solid ${themeColors.border}`,
                      borderRadius: 12,
                    }}
                    styles={{ body: { padding: 40 } }}
                  >
                    <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 24, color: themeColors.foreground }}>
                      {currentSection.title}
                    </h2>
                    
                    <div 
                      style={{ 
                        fontSize: 16, 
                        lineHeight: 1.8, 
                        color: themeColors.foreground,
                      }}
                      className="markdown-content"
                    >
                      <ReactMarkdown
                        components={{
                          h2: ({node, ...props}) => <h3 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 16, color: themeColors.foreground }} {...props} />,
                          h3: ({node, ...props}) => <h4 style={{ fontSize: 18, fontWeight: 600, marginTop: 24, marginBottom: 12, color: themeColors.foreground }} {...props} />,
                          ul: ({node, ...props}) => <ul style={{ fontSize: 16, lineHeight: 1.8, color: themeColors.foreground, marginLeft: 24 }} {...props} />,
                          ol: ({node, ...props}) => <ol style={{ fontSize: 16, lineHeight: 1.8, color: themeColors.foreground, marginLeft: 24 }} {...props} />,
                          p: ({node, ...props}) => <p style={{ fontSize: 16, lineHeight: 1.8, color: themeColors.foreground, marginBottom: 16 }} {...props} />,
                          code: ({node, className, children, ...props}) => {
                            const isInline = !className;
                            return isInline ? (
                              <code style={{ background: themeColors.muted, padding: '2px 6px', borderRadius: 4, fontSize: 14, color: themeColors.foreground }} {...props}>
                                {children}
                              </code>
                            ) : (
                              <code style={{ display: 'block', background: themeColors.muted, padding: 16, borderRadius: 8, overflow: 'auto', fontSize: 14, color: themeColors.foreground }} {...props}>
                                {children}
                              </code>
                            );
                          },
                          pre: ({node, ...props}) => <pre style={{ background: themeColors.muted, padding: 16, borderRadius: 8, overflow: 'auto', marginBottom: 16 }} {...props} />,
                        }}
                      >
                        {currentSection.content}
                      </ReactMarkdown>
                    </div>

                    {/* Special buttons for API Reference section */}
                    {selectedSection === 'api-reference' && (
                      <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                        <Button 
                          size="large" 
                          icon={<ApiOutlined />}
                          onClick={() => window.open('http://localhost:8080/swagger-ui.html', '_blank')}
                        >
                          Open Swagger UI
                        </Button>
                        <Button 
                          size="large"
                          onClick={() => window.open('http://localhost:8080/api-docs', '_blank')}
                        >
                          View OpenAPI JSON
                        </Button>
                      </div>
                    )}
                  </Card>
                </motion.div>
              )}
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
}
