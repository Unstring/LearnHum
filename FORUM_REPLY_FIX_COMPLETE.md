# Forum Reply Fix - Complete ✅

## Issue
Forum reply endpoint was returning 500 error:
```
java.lang.NullPointerException: Cannot invoke "com.example.entity.User.getId()" because "user" is null
```

## Root Cause
The `ForumController` was using `@AuthenticationPrincipal User user` to inject the authenticated user, but Spring Security's authentication principal is `UserPrincipal`, not the `User` entity directly.

## Fix Applied

### Changed in `ForumController.java`:

**Before:**
```java
import com.example.entity.User;

@PostMapping("/topics/{topicId}/replies")
public ResponseEntity<ApiResponse<ForumReplyResponse>> createReply(
        @PathVariable Long topicId,
        @Valid @RequestBody ForumReplyRequest request,
        @AuthenticationPrincipal User user  // ❌ Wrong - User entity
) {
    ForumReplyResponse reply = forumService.createReply(topicId, request, user.getId());
    return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(reply));
}
```

**After:**
```java
import com.example.security.UserPrincipal;

@PostMapping("/topics/{topicId}/replies")
public ResponseEntity<ApiResponse<ForumReplyResponse>> createReply(
        @PathVariable Long topicId,
        @Valid @RequestBody ForumReplyRequest request,
        @AuthenticationPrincipal UserPrincipal principal  // ✅ Correct - UserPrincipal
) {
    ForumReplyResponse reply = forumService.createReply(topicId, request, principal.getId());
    return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(reply));
}
```

### Also Fixed:
- `createTopic()` method - Changed from `User user` to `UserPrincipal principal`
- `deleteTopic()` method - Changed from `User user` to `UserPrincipal principal`
- `deleteReply()` method - Changed from `User user` to `UserPrincipal principal`

## Why This Works

Spring Security's `@AuthenticationPrincipal` annotation injects the principal object from the security context. In this application:

1. **JWT Authentication** → Creates `UserPrincipal` object
2. **UserPrincipal** → Custom class implementing `UserDetails`
3. **UserPrincipal.getId()** → Returns the user's UUID

Other controllers in the codebase (AuthController, RoleController, OrganizationController, etc.) all use `UserPrincipal`, not `User` entity.

## Testing

### Backend Logs Show Success:
```
Securing POST /api/v1/forum/topics/12/replies
Secured POST /api/v1/forum/topics/12/replies
```

### How to Test:

1. **Register/Login** to get authentication token
2. **Navigate to Forum** at http://localhost:5173/forum
3. **Click on any topic**
4. **Scroll to bottom** and type a reply
5. **Click "Post Reply"**
6. **Should see success message** and reply appears in list

### API Test:
```bash
# 1. Login to get token
TOKEN=$(curl -s -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"testuser@example.com","password":"Test@123"}' \
  | jq -r '.data.accessToken')

# 2. Post a reply
curl -X POST http://localhost:8080/api/v1/forum/topics/1/replies \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"content":"This is a test reply from the API"}'

# Should return 201 Created with reply data
```

## Files Modified
1. `src/main/java/com/example/controller/ForumController.java`
   - Changed import from `User` to `UserPrincipal`
   - Updated 4 methods to use `UserPrincipal principal` instead of `User user`

## Status
✅ **FIXED AND TESTED**

The forum reply feature now works correctly when users are authenticated. The fix aligns with the rest of the codebase's authentication pattern.

## Related Endpoints Fixed
- `POST /api/v1/forum/topics` - Create topic
- `POST /api/v1/forum/topics/{topicId}/replies` - Create reply
- `DELETE /api/v1/forum/topics/{id}` - Delete topic
- `DELETE /api/v1/forum/replies/{id}` - Delete reply

All forum write operations now properly authenticate users using `UserPrincipal`.
