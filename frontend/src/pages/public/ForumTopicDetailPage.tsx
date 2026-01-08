import { useMemo, useEffect, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Tag, Avatar, Spin, Button, Input, message } from 'antd';
import {
  ArrowLeftOutlined,
  UserOutlined,
  EyeOutlined,
  MessageOutlined,
  PushpinOutlined,
  LockOutlined,
  CheckCircleOutlined,
  SendOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { forumApi, type ForumReplyRequest, type ForumReplyResponse } from '../../api/forum';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import { useAuthStore } from '../../store/authStore';

const { TextArea } = Input;

export default function ForumTopicDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { actualTheme } = useThemeStore();
  const { isAuthenticated } = useAuthStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const [replyContent, setReplyContent] = useState('');
  const [replyingTo, setReplyingTo] = useState<number | null>(null);

  const { data: topicData, isLoading: topicLoading } = useQuery({
    queryKey: ['forum-topic', slug],
    queryFn: () => forumApi.getTopicBySlug(slug!),
    enabled: !!slug,
  });

  const { data: repliesData, isLoading: repliesLoading } = useQuery({
    queryKey: ['forum-replies', topicData?.data?.id],
    queryFn: () => forumApi.getReplies(topicData!.data.id, { page: 0, size: 100 }),
    enabled: !!topicData?.data?.id,
  });

  const incrementViewMutation = useMutation({
    mutationFn: () => forumApi.incrementTopicView(slug!),
  });

  const createReplyMutation = useMutation({
    mutationFn: (data: ForumReplyRequest) => forumApi.createReply(topicData!.data.id, data),
    onSuccess: () => {
      message.success('Reply posted successfully');
      setReplyContent('');
      setReplyingTo(null);
      queryClient.invalidateQueries({ queryKey: ['forum-replies', topicData?.data?.id] });
      queryClient.invalidateQueries({ queryKey: ['forum-topic', slug] });
    },
    onError: () => {
      message.error('Failed to post reply');
    },
  });

  useEffect(() => {
    if (slug) {
      incrementViewMutation.mutate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const topic = topicData?.data;
  const replies = repliesData?.data?.data || [];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleSubmitReply = () => {
    if (!replyContent.trim()) {
      message.warning('Please enter a reply');
      return;
    }

    createReplyMutation.mutate({
      content: replyContent,
      parentReplyId: replyingTo || undefined,
    });
  };

  if (topicLoading) {
    return (
      <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!topic) {
    return (
      <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: themeColors.foreground }}>Topic not found</h2>
          <Button onClick={() => navigate('/forum')}>Back to Forum</Button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
      {/* Header */}
      <div style={{ background: themeColors.muted, padding: '40px 24px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/forum')}
            style={{ marginBottom: 24 }}
          >
            Back to Forum
          </Button>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              {topic.isPinned && (
                <Tag icon={<PushpinOutlined />} color="gold">Pinned</Tag>
              )}
              {topic.isLocked && (
                <Tag icon={<LockOutlined />} color="default">Locked</Tag>
              )}
              {topic.isSolved && (
                <Tag icon={<CheckCircleOutlined />} color="success">Solved</Tag>
              )}
              <Tag>{topic.category.name}</Tag>
            </div>
            <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16, color: themeColors.foreground, lineHeight: 1.2 }}>
              {topic.title}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', color: themeColors.mutedForeground }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Avatar
                  src={topic.author.profileImageUrl}
                  icon={<UserOutlined />}
                  style={{ background: themeColors.muted }}
                />
                <span style={{ fontWeight: 600, color: themeColors.foreground }}>
                  {topic.author.firstName} {topic.author.lastName}
                </span>
              </div>
              <span>•</span>
              <span>{formatDate(topic.createdAt)}</span>
              <span>•</span>
              <span><EyeOutlined /> {topic.viewCount} views</span>
              <span>•</span>
              <span><MessageOutlined /> {topic.replyCount} replies</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Topic Content */}
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 24px' }}>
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
            styles={{ body: { padding: 32 } }}
          >
            <div
              style={{
                fontSize: 16,
                lineHeight: 1.8,
                color: themeColors.foreground,
                whiteSpace: 'pre-wrap',
              }}
            >
              {topic.content}
            </div>
          </Card>
        </motion.div>

        {/* Replies */}
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: themeColors.foreground }}>
          Replies ({topic.replyCount})
        </h2>

        {repliesLoading ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <Spin />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
            {replies.map((reply: ForumReplyResponse, index: number) => (
              <motion.div
                key={reply.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                  styles={{ body: { padding: 24 } }}
                >
                  <div style={{ display: 'flex', gap: 16 }}>
                    <Avatar
                      size={48}
                      src={reply.author.profileImageUrl}
                      icon={<UserOutlined />}
                      style={{ background: themeColors.muted, flexShrink: 0 }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <div>
                          <div style={{ fontWeight: 600, color: themeColors.foreground }}>
                            {reply.author.firstName} {reply.author.lastName}
                          </div>
                          <div style={{ fontSize: 12, color: themeColors.mutedForeground }}>
                            {formatDate(reply.createdAt)}
                          </div>
                        </div>
                        {reply.isSolution && (
                          <Tag icon={<CheckCircleOutlined />} color="success">Solution</Tag>
                        )}
                      </div>
                      <div style={{ fontSize: 15, lineHeight: 1.6, color: themeColors.foreground, whiteSpace: 'pre-wrap', marginBottom: 12 }}>
                        {reply.content}
                      </div>
                      {isAuthenticated && !topic.isLocked && (
                        <Button
                          size="small"
                          onClick={() => {
                            setReplyingTo(reply.id);
                            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                          }}
                        >
                          Reply
                        </Button>
                      )}

                      {/* Nested Replies */}
                      {reply.replies && reply.replies.length > 0 && (
                        <div style={{ marginTop: 16, paddingLeft: 16, borderLeft: `2px solid ${themeColors.border}` }}>
                          {reply.replies.map((nestedReply: ForumReplyResponse) => (
                            <div key={nestedReply.id} style={{ marginTop: 16 }}>
                              <div style={{ display: 'flex', gap: 12 }}>
                                <Avatar
                                  size={32}
                                  src={nestedReply.author.profileImageUrl}
                                  icon={<UserOutlined />}
                                  style={{ background: themeColors.muted, flexShrink: 0 }}
                                />
                                <div style={{ flex: 1 }}>
                                  <div style={{ fontWeight: 600, fontSize: 14, color: themeColors.foreground }}>
                                    {nestedReply.author.firstName} {nestedReply.author.lastName}
                                  </div>
                                  <div style={{ fontSize: 12, color: themeColors.mutedForeground, marginBottom: 8 }}>
                                    {formatDate(nestedReply.createdAt)}
                                  </div>
                                  <div style={{ fontSize: 14, lineHeight: 1.6, color: themeColors.foreground, whiteSpace: 'pre-wrap' }}>
                                    {nestedReply.content}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Reply Form */}
        {isAuthenticated && !topic.isLocked && (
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
              styles={{ body: { padding: 24 } }}
            >
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, color: themeColors.foreground }}>
                {replyingTo ? 'Reply to comment' : 'Post a reply'}
              </h3>
              {replyingTo && (
                <div style={{ marginBottom: 12 }}>
                  <Tag closable onClose={() => setReplyingTo(null)}>
                    Replying to comment
                  </Tag>
                </div>
              )}
              <TextArea
                rows={4}
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="Write your reply..."
                style={{ marginBottom: 16, borderRadius: 8 }}
              />
              <Button
                type="primary"
                icon={<SendOutlined />}
                onClick={handleSubmitReply}
                loading={createReplyMutation.isPending}
              >
                Post Reply
              </Button>
            </Card>
          </motion.div>
        )}

        {!isAuthenticated && (
          <Card
            style={{
              background: themeColors.card,
              border: `1px solid ${themeColors.border}`,
              borderRadius: 12,
              textAlign: 'center',
            }}
            styles={{ body: { padding: 40 } }}
          >
            <p style={{ fontSize: 16, color: themeColors.mutedForeground, marginBottom: 16 }}>
              Please log in to reply to this topic
            </p>
            <Button type="primary" onClick={() => navigate('/login')}>
              Log In
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
