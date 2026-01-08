import { useState, useEffect, useMemo, useCallback } from 'react';
import { Typography, Card, Tag, Space, Spin, Input, Select, Button } from 'antd';
import { 
  ApiOutlined, SearchOutlined, InfoCircleOutlined, RocketOutlined,
  CheckCircleOutlined, CodeOutlined, FileTextOutlined, ThunderboltOutlined
} from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';
import { getThemeColors, colors } from '../../theme/colors';
import axios from 'axios';

const { Title, Text, Paragraph } = Typography;

interface ApiEndpoint {
  path: string;
  method: string;
  summary: string;
  description?: string;
  tags: string[];
  parameters?: Array<{
    name: string;
    in: string;
    required: boolean;
    schema: { type: string; example?: unknown; default?: unknown };
    description?: string;
  }>;
  requestBody?: {
    required: boolean;
    content: {
      [key: string]: {
        schema: unknown;
      };
    };
  };
  responses: {
    [key: string]: {
      description: string;
      content?: unknown;
    };
  };
}

interface ApiSpec {
  info: {
    title: string;
    version: string;
    description?: string;
  };
  servers: Array<{
    url: string;
    description?: string;
  }>;
  paths: {
    [key: string]: {
      [method: string]: unknown;
    };
  };
  tags?: Array<{
    name: string;
    description?: string;
  }>;
}

export default function ApiReferencePage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const [apiSpec, setApiSpec] = useState<ApiSpec | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [endpoints, setEndpoints] = useState<ApiEndpoint[]>([]);
  const [expandedEndpoint, setExpandedEndpoint] = useState<string | null>(null);

  const fetchApiSpec = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:8080/api-docs');
      setApiSpec(response.data);
      parseEndpoints(response.data);
    } catch (err) {
      console.error('Failed to load API documentation from backend:', err);
      setApiSpec(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApiSpec();
  }, [fetchApiSpec]);

  const parseEndpoints = (spec: ApiSpec) => {
    const parsedEndpoints: ApiEndpoint[] = [];
    
    Object.entries(spec.paths).forEach(([path, methods]) => {
      Object.entries(methods).forEach(([method, details]) => {
        if (['get', 'post', 'put', 'delete', 'patch'].includes(method.toLowerCase())) {
          const detailsObj = details as Record<string, unknown>;
          parsedEndpoints.push({
            path,
            method: method.toUpperCase(),
            summary: (detailsObj.summary as string) || '',
            description: (detailsObj.description as string) || '',
            tags: (detailsObj.tags as string[]) || [],
            parameters: (detailsObj.parameters as ApiEndpoint['parameters']) || [],
            requestBody: detailsObj.requestBody as ApiEndpoint['requestBody'],
            responses: (detailsObj.responses as ApiEndpoint['responses']) || {},
          });
        }
      });
    });

    setEndpoints(parsedEndpoints);
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET': return { bg: '#EBF5FF', color: '#2563EB', border: '#60A5FA' };
      case 'POST': return { bg: '#ECFDF5', color: '#059669', border: '#34D399' };
      case 'PUT': return { bg: '#FEF3C7', color: '#D97706', border: '#FCD34D' };
      case 'DELETE': return { bg: '#FEE2E2', color: '#DC2626', border: '#FCA5A5' };
      case 'PATCH': return { bg: '#F3E8FF', color: '#9333EA', border: '#C084FC' };
      default: return { bg: themeColors.muted, color: themeColors.mutedForeground, border: themeColors.border };
    }
  };

  const getMethodColorDark = (method: string) => {
    switch (method) {
      case 'GET': return { bg: '#1E3A8A', color: '#93C5FD', border: '#3B82F6' };
      case 'POST': return { bg: '#064E3B', color: '#6EE7B7', border: '#10B981' };
      case 'PUT': return { bg: '#78350F', color: '#FCD34D', border: '#F59E0B' };
      case 'DELETE': return { bg: '#7F1D1D', color: '#FCA5A5', border: '#EF4444' };
      case 'PATCH': return { bg: '#581C87', color: '#D8B4FE', border: '#A855F7' };
      default: return { bg: themeColors.muted, color: themeColors.mutedForeground, border: themeColors.border };
    }
  };

  const getMethodStyle = (method: string) => {
    return actualTheme === 'dark' ? getMethodColorDark(method) : getMethodColor(method);
  };

  const getTagColor = (tag: string) => {
    const colors = {
      'Authentication': '#3B82F6',
      'Courses': '#10B981',
      'Enrollments': '#F59E0B',
      'Users': '#8B5CF6',
      'Organizations': '#EC4899',
      'Roles': '#06B6D4',
      'Subscriptions': '#F97316',
      'Audit Logs': '#6366F1',
      'Instructor': '#14B8A6',
    };
    return colors[tag as keyof typeof colors] || '#6B7280';
  };

  const filteredEndpoints = endpoints.filter(endpoint => {
    const matchesSearch = 
      endpoint.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
      endpoint.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      endpoint.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTag = selectedTag === 'all' || endpoint.tags.includes(selectedTag);
    
    return matchesSearch && matchesTag;
  });

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    endpoints.forEach(endpoint => {
      endpoint.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [endpoints]);

  const groupedEndpoints = useMemo(() => {
    const grouped: { [key: string]: ApiEndpoint[] } = {};
    filteredEndpoints.forEach(endpoint => {
      const tag = endpoint.tags[0] || 'Other';
      if (!grouped[tag]) {
        grouped[tag] = [];
      }
      grouped[tag].push(endpoint);
    });
    return grouped;
  }, [filteredEndpoints]);

  if (loading) {
    return (
      <div style={{
        minHeight: 'calc(100vh - 56px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: actualTheme === 'dark' 
          ? 'linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 100%)'
          : 'linear-gradient(135deg, #F5F5F5 0%, #FFFFFF 100%)',
      }}>
        <Spin size="large" />
        <Text style={{ marginTop: 24, color: themeColors.mutedForeground }}>
          Loading API Documentation...
        </Text>
      </div>
    );
  }

  if (!apiSpec) {
    return (
      <div style={{
        minHeight: 'calc(100vh - 56px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: actualTheme === 'dark' 
          ? 'linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 100%)'
          : 'linear-gradient(135deg, #F5F5F5 0%, #FFFFFF 100%)',
        padding: '60px 20px',
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card style={{
            background: themeColors.card,
            borderColor: themeColors.border,
            textAlign: 'center',
            padding: 60,
            maxWidth: 600,
            boxShadow: actualTheme === 'dark'
              ? '0 20px 60px rgba(0, 0, 0, 0.5)'
              : '0 20px 60px rgba(0, 0, 0, 0.1)',
          }}>
            <InfoCircleOutlined style={{ fontSize: 64, color: colors.red.primary, marginBottom: 24 }} />
            <Title level={3} style={{ color: themeColors.foreground, marginBottom: 16 }}>
              Unable to Load API Documentation
            </Title>
            <Paragraph style={{ color: themeColors.mutedForeground, fontSize: 16, marginBottom: 24 }}>
              Could not connect to the backend server at <code style={{
                background: themeColors.muted,
                padding: '2px 8px',
                borderRadius: 4,
                color: colors.blue.primary,
              }}>http://localhost:8080/api-docs</code>
            </Paragraph>
            <Paragraph style={{ color: themeColors.mutedForeground, marginBottom: 24 }}>
              Please make sure the backend server is running and try again.
            </Paragraph>
            <Button 
              type="primary" 
              size="large"
              icon={<RocketOutlined />}
              onClick={() => window.location.reload()}
            >
              Retry Connection
            </Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 56px)',
      background: actualTheme === 'dark' 
        ? 'linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 100%)'
        : 'linear-gradient(135deg, #F5F5F5 0%, #FFFFFF 100%)',
      padding: '80px 20px',
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 60 }}
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <ApiOutlined style={{ 
              fontSize: 80, 
              color: colors.blue.primary, 
              marginBottom: 24,
              filter: 'drop-shadow(0 4px 12px rgba(59, 130, 246, 0.3))',
            }} />
          </motion.div>
          
          <Title level={1} style={{ 
            color: themeColors.foreground, 
            marginBottom: 16,
            fontSize: 56,
            fontWeight: 800,
          }}>
            {apiSpec?.info.title || 'API Reference'}
          </Title>
          
          <Paragraph style={{ 
            fontSize: 20, 
            color: themeColors.mutedForeground, 
            marginBottom: 24,
            maxWidth: 700,
            margin: '0 auto 24px',
          }}>
            {apiSpec?.info.description || 'Complete API documentation for developers'}
          </Paragraph>
          
          <Space size="middle">
            <Tag color="blue" style={{ fontSize: 14, padding: '6px 16px' }}>
              <ThunderboltOutlined /> Version {apiSpec?.info.version || '1.0.0'}
            </Tag>
            <Tag color="green" style={{ fontSize: 14, padding: '6px 16px' }}>
              <CheckCircleOutlined /> {endpoints.length} Endpoints
            </Tag>
            <Tag color="purple" style={{ fontSize: 14, padding: '6px 16px' }}>
              <FileTextOutlined /> {allTags.length} Categories
            </Tag>
          </Space>
        </motion.div>

        {/* Server Info */}
        {apiSpec?.servers && apiSpec.servers.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card style={{
              background: themeColors.card,
              borderColor: themeColors.border,
              marginBottom: 32,
              boxShadow: actualTheme === 'dark'
                ? '0 4px 20px rgba(0, 0, 0, 0.3)'
                : '0 4px 20px rgba(0, 0, 0, 0.08)',
            }}>
              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <CodeOutlined style={{ fontSize: 24, color: colors.blue.primary }} />
                  <Title level={4} style={{ color: themeColors.foreground, margin: 0 }}>
                    Base URLs
                  </Title>
                </div>
                {apiSpec.servers.map((server, index) => (
                  <div key={index} style={{
                    padding: 16,
                    background: themeColors.muted,
                    borderRadius: 8,
                    border: `1px solid ${themeColors.border}`,
                  }}>
                    <code style={{
                      padding: '8px 12px',
                      background: actualTheme === 'dark' ? '#0A0A0A' : '#FFFFFF',
                      borderRadius: 6,
                      color: colors.blue.primary,
                      fontSize: 15,
                      fontFamily: 'monospace',
                      fontWeight: 600,
                      border: `1px solid ${themeColors.border}`,
                      display: 'inline-block',
                    }}>
                      {server.url}
                    </code>
                    {server.description && (
                      <Text style={{ 
                        marginLeft: 16, 
                        color: themeColors.mutedForeground,
                        fontSize: 14,
                      }}>
                        • {server.description}
                      </Text>
                    )}
                  </div>
                ))}
              </Space>
            </Card>
          </motion.div>
        )}

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card style={{
            background: themeColors.card,
            borderColor: themeColors.border,
            marginBottom: 32,
            boxShadow: actualTheme === 'dark'
              ? '0 4px 20px rgba(0, 0, 0, 0.3)'
              : '0 4px 20px rgba(0, 0, 0, 0.08)',
          }}>
            <Space size="middle" style={{ width: '100%', flexWrap: 'wrap' }}>
              <Input
                placeholder="Search endpoints, paths, descriptions..."
                prefix={<SearchOutlined style={{ color: themeColors.mutedForeground }} />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ width: 350 }}
                size="large"
                allowClear
              />
              <Select
                value={selectedTag}
                onChange={setSelectedTag}
                style={{ width: 220 }}
                size="large"
                options={[
                  { label: '🌐 All Categories', value: 'all' },
                  ...allTags.map(tag => ({ 
                    label: `${tag} (${endpoints.filter(e => e.tags.includes(tag)).length})`, 
                    value: tag 
                  })),
                ]}
              />
              <div style={{
                padding: '8px 16px',
                background: themeColors.muted,
                borderRadius: 8,
                border: `1px solid ${themeColors.border}`,
              }}>
                <Text style={{ color: themeColors.foreground, fontWeight: 600 }}>
                  {filteredEndpoints.length} endpoint{filteredEndpoints.length !== 1 ? 's' : ''} found
                </Text>
              </div>
            </Space>
          </Card>
        </motion.div>

        {/* Endpoints by Category */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {Object.entries(groupedEndpoints).map(([tag, tagEndpoints], groupIndex) => (
            <div key={tag} style={{ marginBottom: 48 }}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  marginBottom: 24,
                }}
              >
                <div style={{
                  width: 4,
                  height: 32,
                  background: getTagColor(tag),
                  borderRadius: 4,
                }} />
                <Title level={2} style={{ 
                  color: themeColors.foreground, 
                  margin: 0,
                  fontSize: 32,
                  fontWeight: 700,
                }}>
                  {tag}
                </Title>
                <Tag color={getTagColor(tag)} style={{ fontSize: 13, padding: '4px 12px' }}>
                  {tagEndpoints.length} endpoint{tagEndpoints.length !== 1 ? 's' : ''}
                </Tag>
              </motion.div>

              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                {tagEndpoints.map((endpoint, endpointIndex) => {
                  const endpointKey = `${endpoint.method}-${endpoint.path}`;
                  const isExpanded = expandedEndpoint === endpointKey;
                  const methodStyle = getMethodStyle(endpoint.method);

                  return (
                    <motion.div
                      key={endpointKey}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: endpointIndex * 0.05 }}
                    >
                      <Card
                        hoverable
                        onClick={() => setExpandedEndpoint(isExpanded ? null : endpointKey)}
                        style={{
                          background: themeColors.card,
                          borderColor: isExpanded ? getTagColor(tag) : themeColors.border,
                          borderWidth: isExpanded ? 2 : 1,
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          boxShadow: isExpanded
                            ? `0 8px 24px ${getTagColor(tag)}30`
                            : actualTheme === 'dark'
                            ? '0 2px 8px rgba(0, 0, 0, 0.2)'
                            : '0 2px 8px rgba(0, 0, 0, 0.06)',
                        }}
                      >
                        {/* Endpoint Header */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                          <div style={{
                            padding: '6px 16px',
                            background: methodStyle.bg,
                            color: methodStyle.color,
                            border: `2px solid ${methodStyle.border}`,
                            borderRadius: 8,
                            fontWeight: 700,
                            fontSize: 13,
                            minWidth: 80,
                            textAlign: 'center',
                            letterSpacing: '0.5px',
                          }}>
                            {endpoint.method}
                          </div>
                          
                          <code style={{
                            color: themeColors.foreground,
                            fontSize: 15,
                            fontFamily: 'monospace',
                            fontWeight: 600,
                            flex: 1,
                            minWidth: 200,
                          }}>
                            {endpoint.path}
                          </code>
                          
                          <Text style={{ 
                            color: themeColors.mutedForeground,
                            fontSize: 14,
                          }}>
                            {endpoint.summary}
                          </Text>
                        </div>

                        {/* Expanded Content */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              style={{ marginTop: 24, paddingTop: 24, borderTop: `1px solid ${themeColors.border}` }}
                            >
                              {/* Description */}
                              {endpoint.description && (
                                <div style={{ marginBottom: 24 }}>
                                  <Title level={5} style={{ color: themeColors.foreground, marginBottom: 12 }}>
                                    📝 Description
                                  </Title>
                                  <Paragraph style={{ 
                                    color: themeColors.mutedForeground,
                                    fontSize: 15,
                                    lineHeight: 1.8,
                                  }}>
                                    {endpoint.description}
                                  </Paragraph>
                                </div>
                              )}

                              {/* Parameters */}
                              {endpoint.parameters && endpoint.parameters.length > 0 && (
                                <div style={{ marginBottom: 24 }}>
                                  <Title level={5} style={{ color: themeColors.foreground, marginBottom: 12 }}>
                                    🔧 Parameters
                                  </Title>
                                  <div style={{
                                    background: themeColors.muted,
                                    borderRadius: 8,
                                    padding: 16,
                                    border: `1px solid ${themeColors.border}`,
                                  }}>
                                    {endpoint.parameters.map((param, paramIndex) => (
                                      <div 
                                        key={paramIndex} 
                                        style={{ 
                                          marginBottom: paramIndex < endpoint.parameters!.length - 1 ? 16 : 0,
                                          paddingBottom: paramIndex < endpoint.parameters!.length - 1 ? 16 : 0,
                                          borderBottom: paramIndex < endpoint.parameters!.length - 1 ? `1px solid ${themeColors.border}` : 'none',
                                        }}
                                      >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                                          <code style={{
                                            color: colors.blue.primary,
                                            fontWeight: 700,
                                            fontFamily: 'monospace',
                                            fontSize: 14,
                                          }}>
                                            {param.name}
                                          </code>
                                          <Tag style={{ fontSize: 11, margin: 0 }}>
                                            {param.in}
                                          </Tag>
                                          <Tag color="blue" style={{ fontSize: 11, margin: 0 }}>
                                            {param.schema.type}
                                          </Tag>
                                          {param.required && (
                                            <Tag color="red" style={{ fontSize: 11, margin: 0 }}>
                                              required
                                            </Tag>
                                          )}
                                          {param.schema.default !== undefined && (
                                            <Tag color="green" style={{ fontSize: 11, margin: 0 }}>
                                              default: {String(param.schema.default)}
                                            </Tag>
                                          )}
                                        </div>
                                        {param.description && (
                                          <Text style={{ color: themeColors.mutedForeground, fontSize: 13, display: 'block', marginBottom: 4 }}>
                                            {param.description}
                                          </Text>
                                        )}
                                        {param.schema.example !== undefined && (
                                          <code style={{
                                            display: 'block',
                                            padding: '6px 10px',
                                            background: actualTheme === 'dark' ? '#0A0A0A' : '#FFFFFF',
                                            border: `1px solid ${themeColors.border}`,
                                            borderRadius: 4,
                                            color: colors.green.primary,
                                            fontSize: 12,
                                            fontFamily: 'monospace',
                                          }}>
                                            Example: {JSON.stringify(param.schema.example)}
                                          </code>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Request Body */}
                              {endpoint.requestBody && (
                                <div style={{ marginBottom: 24 }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                                    <Title level={5} style={{ color: themeColors.foreground, margin: 0 }}>
                                      📤 Request Body
                                    </Title>
                                    {endpoint.requestBody.required && (
                                      <Tag color="red" style={{ fontSize: 11 }}>
                                        required
                                      </Tag>
                                    )}
                                  </div>
                                  <div style={{
                                    background: actualTheme === 'dark' ? '#0A0A0A' : '#FFFFFF',
                                    borderRadius: 8,
                                    padding: 16,
                                    border: `1px solid ${themeColors.border}`,
                                    overflow: 'auto',
                                  }}>
                                    <pre style={{
                                      margin: 0,
                                      color: themeColors.foreground,
                                      fontSize: 13,
                                      fontFamily: 'monospace',
                                      lineHeight: 1.6,
                                    }}>
                                      {JSON.stringify(endpoint.requestBody.content, null, 2)}
                                    </pre>
                                  </div>
                                </div>
                              )}

                              {/* Responses */}
                              <div>
                                <Title level={5} style={{ color: themeColors.foreground, marginBottom: 12 }}>
                                  📥 Responses
                                </Title>
                                <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                                  {Object.entries(endpoint.responses).map(([code, response]) => {
                                    const statusColor = 
                                      code.startsWith('2') ? colors.green.primary :
                                      code.startsWith('4') ? colors.yellow.primary :
                                      code.startsWith('5') ? colors.red.primary :
                                      themeColors.mutedForeground;

                                    return (
                                      <div
                                        key={code}
                                        style={{
                                          background: themeColors.muted,
                                          borderRadius: 8,
                                          padding: 16,
                                          borderLeft: `4px solid ${statusColor}`,
                                          border: `1px solid ${themeColors.border}`,
                                          borderLeftWidth: 4,
                                          borderLeftColor: statusColor,
                                        }}
                                      >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: (response.content && typeof response.content === 'object') ? 12 : 0 }}>
                                          <Tag
                                            color={
                                              code.startsWith('2') ? 'success' :
                                              code.startsWith('4') ? 'warning' :
                                              code.startsWith('5') ? 'error' :
                                              'default'
                                            }
                                            style={{ fontWeight: 700, fontSize: 13, padding: '4px 12px' }}
                                          >
                                            {code}
                                          </Tag>
                                          <Text style={{ color: themeColors.foreground, fontWeight: 500, fontSize: 14 }}>
                                            {response.description}
                                          </Text>
                                        </div>
                                        {response.content && typeof response.content === 'object' ? (
                                          <div style={{
                                            background: actualTheme === 'dark' ? '#0A0A0A' : '#FFFFFF',
                                            borderRadius: 6,
                                            padding: 12,
                                            border: `1px solid ${themeColors.border}`,
                                            overflow: 'auto',
                                          }}>
                                            <pre style={{
                                              margin: 0,
                                              color: themeColors.mutedForeground,
                                              fontSize: 12,
                                              fontFamily: 'monospace',
                                              lineHeight: 1.5,
                                            }}>
                                              {JSON.stringify(response.content, null, 2)}
                                            </pre>
                                          </div>
                                        ) : null}
                                      </div>
                                    );
                                  })}
                                </Space>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </Card>
                    </motion.div>
                  );
                })}
              </Space>
            </div>
          ))}
        </motion.div>

        {/* No Results */}
        {filteredEndpoints.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card style={{
              background: themeColors.card,
              borderColor: themeColors.border,
              textAlign: 'center',
              padding: 80,
              boxShadow: actualTheme === 'dark'
                ? '0 8px 24px rgba(0, 0, 0, 0.3)'
                : '0 8px 24px rgba(0, 0, 0, 0.08)',
            }}>
              <InfoCircleOutlined style={{ fontSize: 64, color: themeColors.mutedForeground, marginBottom: 24 }} />
              <Title level={3} style={{ color: themeColors.foreground, marginBottom: 16 }}>
                No Endpoints Found
              </Title>
              <Paragraph style={{ color: themeColors.mutedForeground, fontSize: 16, marginBottom: 24 }}>
                Try adjusting your search or filter criteria
              </Paragraph>
              <Button 
                type="primary" 
                size="large"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedTag('all');
                }}
              >
                Clear Filters
              </Button>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
