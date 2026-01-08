package com.example.repository;

import com.example.entity.ForumReply;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ForumReplyRepository extends JpaRepository<ForumReply, Long> {
    
    @Query("SELECT r FROM ForumReply r WHERE r.deletedAt IS NULL AND r.topic.id = :topicId AND r.parentReply IS NULL")
    Page<ForumReply> findByTopicAndNotDeleted(@Param("topicId") Long topicId, Pageable pageable);
    
    @Query("SELECT r FROM ForumReply r WHERE r.deletedAt IS NULL AND r.parentReply.id = :parentId")
    List<ForumReply> findRepliesByParent(@Param("parentId") Long parentId);
}
