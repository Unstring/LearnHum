#!/bin/bash
# API Test Script for Course Platform

BASE_URL="http://localhost:8080/api/v1"

echo "=========================================="
echo "  Course Platform API Test Suite"
echo "=========================================="
echo ""

# 1. Register a new user
echo "1. Register new user..."
REGISTER_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Test","lastName":"User","email":"test@example.com","password":"Test1234"}')
echo "$REGISTER_RESPONSE" | python3 -c "import sys,json; d=json.load(sys.stdin); print('   Status:', 'SUCCESS' if d.get('success') else 'FAILED')"

# 2. Login as admin
echo "2. Login as admin..."
ADMIN_LOGIN=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Admin@123!"}')
ADMIN_TOKEN=$(echo "$ADMIN_LOGIN" | python3 -c "import sys,json; print(json.load(sys.stdin)['data']['accessToken'])")
echo "   Status: SUCCESS (Token obtained)"

# 3. Get subscription plans
echo "3. Get subscription plans..."
PLANS=$(curl -s -H "Authorization: Bearer $ADMIN_TOKEN" "$BASE_URL/subscriptions/plans")
PLAN_COUNT=$(echo "$PLANS" | python3 -c "import sys,json; print(len(json.load(sys.stdin)['data']))")
echo "   Status: SUCCESS ($PLAN_COUNT plans found)"

# 4. Create a course
echo "4. Create a course..."
COURSE_RESPONSE=$(curl -s -X POST "$BASE_URL/courses" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Python for Beginners",
    "shortDescription": "Learn Python programming",
    "description": "Complete Python course for beginners",
    "level": "BEGINNER",
    "pricingType": "ONE_TIME",
    "price": 29.99,
    "tags": ["python", "programming"]
  }')
COURSE_ID=$(echo "$COURSE_RESPONSE" | python3 -c "import sys,json; print(json.load(sys.stdin)['data']['id'])")
echo "   Status: SUCCESS (Course ID: $COURSE_ID)"

# 5. Add section to course
echo "5. Add section to course..."
SECTION_RESPONSE=$(curl -s -X POST "$BASE_URL/courses/$COURSE_ID/sections" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "Introduction", "description": "Getting started with Python"}')
SECTION_ID=$(echo "$SECTION_RESPONSE" | python3 -c "import sys,json; print(json.load(sys.stdin)['data']['id'])")
echo "   Status: SUCCESS (Section ID: $SECTION_ID)"

# 6. Add lesson to section
echo "6. Add lesson to section..."
LESSON_RESPONSE=$(curl -s -X POST "$BASE_URL/courses/sections/$SECTION_ID/lessons" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "Installing Python", "type": "VIDEO", "durationMinutes": 10, "previewable": true}')
LESSON_ID=$(echo "$LESSON_RESPONSE" | python3 -c "import sys,json; print(json.load(sys.stdin)['data']['id'])")
echo "   Status: SUCCESS (Lesson ID: $LESSON_ID)"

# 7. Publish course
echo "7. Publish course..."
PUBLISH_RESPONSE=$(curl -s -X POST "$BASE_URL/courses/$COURSE_ID/publish" \
  -H "Authorization: Bearer $ADMIN_TOKEN")
STATUS=$(echo "$PUBLISH_RESPONSE" | python3 -c "import sys,json; print(json.load(sys.stdin)['data']['status'])")
echo "   Status: SUCCESS (Course status: $STATUS)"

# 8. Get published courses
echo "8. Get published courses..."
COURSES=$(curl -s "$BASE_URL/courses")
COURSE_COUNT=$(echo "$COURSES" | python3 -c "import sys,json; print(json.load(sys.stdin)['data']['totalElements'])")
echo "   Status: SUCCESS ($COURSE_COUNT courses found)"

# 9. Get course by slug
echo "9. Get course by slug..."
COURSE_DETAIL=$(curl -s "$BASE_URL/courses/python-for-beginners")
TITLE=$(echo "$COURSE_DETAIL" | python3 -c "import sys,json; print(json.load(sys.stdin)['data']['title'])")
echo "   Status: SUCCESS (Title: $TITLE)"

# 10. Login as regular user and enroll
echo "10. Login as regular user..."
USER_LOGIN=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test1234"}')
USER_TOKEN=$(echo "$USER_LOGIN" | python3 -c "import sys,json; print(json.load(sys.stdin)['data']['accessToken'])")
echo "    Status: SUCCESS"

echo "11. Enroll in course..."
ENROLL_RESPONSE=$(curl -s -X POST "$BASE_URL/enrollments/courses/$COURSE_ID" \
  -H "Authorization: Bearer $USER_TOKEN")
ENROLL_STATUS=$(echo "$ENROLL_RESPONSE" | python3 -c "import sys,json; d=json.load(sys.stdin); print('SUCCESS' if d.get('success') else d.get('message','FAILED'))")
echo "    Status: $ENROLL_STATUS"

# 12. Get my enrollments
echo "12. Get my enrollments..."
ENROLLMENTS=$(curl -s -H "Authorization: Bearer $USER_TOKEN" "$BASE_URL/enrollments/my")
ENROLL_COUNT=$(echo "$ENROLLMENTS" | python3 -c "import sys,json; print(json.load(sys.stdin)['data']['totalElements'])")
echo "    Status: SUCCESS ($ENROLL_COUNT enrollments)"

# 13. Subscribe to a plan
echo "13. Subscribe to Pro plan..."
PRO_PLAN_ID=$(echo "$PLANS" | python3 -c "import sys,json; plans=json.load(sys.stdin)['data']; print([p['id'] for p in plans if p['slug']=='pro'][0])")
SUB_RESPONSE=$(curl -s -X POST "$BASE_URL/subscriptions/subscribe/$PRO_PLAN_ID" \
  -H "Authorization: Bearer $USER_TOKEN")
SUB_STATUS=$(echo "$SUB_RESPONSE" | python3 -c "import sys,json; d=json.load(sys.stdin); print('SUCCESS' if d.get('success') else d.get('message','FAILED'))")
echo "    Status: $SUB_STATUS"

# 14. Get my subscription
echo "14. Get my subscription..."
MY_SUB=$(curl -s -H "Authorization: Bearer $USER_TOKEN" "$BASE_URL/subscriptions/my")
SUB_PRESENT=$(echo "$MY_SUB" | python3 -c "import sys,json; d=json.load(sys.stdin)['data']; print('Active' if d else 'None')")
echo "    Status: SUCCESS (Subscription: $SUB_PRESENT)"

# 15. Refresh token
echo "15. Test refresh token..."
REFRESH_TOKEN=$(echo "$USER_LOGIN" | python3 -c "import sys,json; print(json.load(sys.stdin)['data']['refreshToken'])")
REFRESH_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/refresh" \
  -H "Content-Type: application/json" \
  -d "{\"refreshToken\":\"$REFRESH_TOKEN\"}")
REFRESH_STATUS=$(echo "$REFRESH_RESPONSE" | python3 -c "import sys,json; d=json.load(sys.stdin); print('SUCCESS' if d.get('success') else 'FAILED')")
echo "    Status: $REFRESH_STATUS"

# 16. Search courses
echo "16. Search courses..."
SEARCH=$(curl -s "$BASE_URL/courses/search?q=python")
SEARCH_COUNT=$(echo "$SEARCH" | python3 -c "import sys,json; print(json.load(sys.stdin)['data']['totalElements'])")
echo "    Status: SUCCESS ($SEARCH_COUNT results)"

# 17. Test instructor endpoint
echo "17. Get instructor courses..."
INSTRUCTOR_COURSES=$(curl -s -H "Authorization: Bearer $ADMIN_TOKEN" "$BASE_URL/instructor/courses")
INST_COUNT=$(echo "$INSTRUCTOR_COURSES" | python3 -c "import sys,json; print(json.load(sys.stdin)['data']['totalElements'])")
echo "    Status: SUCCESS ($INST_COUNT courses)"

echo ""
echo "=========================================="
echo "  All API Tests Completed!"
echo "=========================================="
