# Blog Page Fix - Java 25 Compatibility Issue

## Problem
The blog detail page was showing "Post not found" even though the backend returns data correctly. Investigation revealed that the BlogPostController returns unwrapped responses while other controllers use `ApiResponse` wrapper.

## Root Cause
- Backend BlogPostController returns raw `BlogPostResponse` objects
- Other controllers wrap responses in `ApiResponse.success(data)` format
- Frontend was expecting unwrapped responses (which is correct for BlogPostController)
- The actual issue is that the backend cannot compile due to Java 25/Lombok incompatibility

## Java 25 Compatibility Issue
**CRITICAL**: The project cannot compile with Java 25 due to Lombok incompatibility.

### Error:
```
Fatal error compiling: java.lang.ExceptionInInitializerError: com.sun.tools.javac.code.TypeTag :: UNKNOWN
```

### Attempted Fixes:
1. ✅ Updated Maven compiler plugin to 3.13.0
2. ✅ Updated Lombok to 1.18.36 (latest)
3. ✅ Added JVM compiler args to open internal packages
4. ❌ Still fails - Java 25 is too new for current Lombok/Spring Boot combination

## Solution Required
**The user MUST install Java 17 or Java 21 to run this project.**

### Recommended Installation Methods:

#### Option 1: Using Homebrew (Recommended)
```bash
# Install Java 17 LTS
brew install openjdk@17

# Set JAVA_HOME
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home
export PATH="$JAVA_HOME/bin:$PATH"

# Add to ~/.zshrc to make permanent
echo 'export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home' >> ~/.zshrc
echo 'export PATH="$JAVA_HOME/bin:$PATH"' >> ~/.zshrc
```

#### Option 2: Using SDKMAN (Alternative)
```bash
# Install SDKMAN
curl -s "https://get.sdkman.io" | bash
source "$HOME/.sdkman/bin/sdkman-init.sh"

# Install Java 17
sdk install java 17.0.9-tem

# Use Java 17
sdk use java 17.0.9-tem
```

#### Option 3: Download from Oracle
Download Java 17 from: https://www.oracle.com/java/technologies/downloads/#java17

## After Installing Java 17/21

1. Verify Java version:
```bash
java -version
# Should show: java version "17.x.x" or "21.x.x"
```

2. Start the backend:
```bash
mvn spring-boot:run -DskipTests
```

3. The backend should start successfully on port 8080

## Frontend Status
The frontend code is correct and ready:
- ✅ `BlogDetailPage.tsx` - Properly handles blog post display with null checks
- ✅ `frontend/src/api/blog.ts` - Correctly extracts `response.data` (unwrapped)
- ✅ All error handling and loading states implemented
- ✅ Theme-aware styling with dark mode support
- ✅ Markdown rendering with `MarkdownContent` component

## Files Modified
### Backend:
- `pom.xml` - Updated Maven compiler plugin to 3.13.0, Lombok to 1.18.36, added compiler args
- `src/main/java/com/example/controller/BlogPostController.java` - No changes (returns unwrapped responses)

### Frontend:
- `frontend/src/pages/public/BlogDetailPage.tsx` - Complete rewrite with proper error handling
- `frontend/src/api/blog.ts` - Returns `response.data` (unwrapped)

## Testing After Java Fix
Once Java 17/21 is installed and backend is running:

1. Navigate to: http://localhost:5173/blog/power-of-community-online-learning
2. Should display the full blog post with:
   - Hero section with title and metadata
   - Featured image
   - Full markdown content
   - Author card
   - Tags section
   - Sidebar with share buttons and stats

## Next Steps
1. **IMMEDIATE**: Install Java 17 or 21
2. Restart backend with `mvn spring-boot:run -DskipTests`
3. Test blog detail page
4. Continue with course detail page improvements if needed
