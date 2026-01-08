# Backend Setup and Running Guide

## Prerequisites

- Java 17 (OpenJDK)
- Maven 3.6+
- MySQL 8.0+
- Environment variables configured in `src/main/resources/application.properties`

## Development Mode (Auto-Restart)

### Quick Start
```bash
./scripts/dev-backend.sh
```

This will:
- Start Spring Boot in development mode
- Enable auto-restart on code changes
- Use Spring Boot DevTools for hot reload
- Run on port 8080 (default)

### What Gets Auto-Restarted?
- Java source files (`.java`)
- Resources files (`.properties`, `.yml`)
- Static resources
- Templates

### What Doesn't Trigger Restart?
- Changes in `target/` directory
- Changes in `.git/` directory
- Changes in IDE-specific files

### Manual Restart
If you need to manually restart, just press `Ctrl+C` and run the script again.

## Production Mode (JAR File)

### 1. Build the JAR
```bash
./scripts/build-jar.sh
```

This will:
- Clean previous builds
- Compile the code
- Run tests (use `-DskipTests` to skip)
- Package into JAR file
- Output: `target/course-platform-1.0.0.jar`

### 2. Run the JAR
```bash
./scripts/run-jar.sh
```

Or manually:
```bash
java -jar target/course-platform-1.0.0.jar
```

### 3. Run with Custom Profile
```bash
java -jar target/course-platform-1.0.0.jar --spring.profiles.active=prod
```

### 4. Run with Custom Port
```bash
java -jar target/course-platform-1.0.0.jar --server.port=9090
```

## Maven Commands

### Run in Development Mode
```bash
./mvnw spring-boot:run
```

### Build JAR (skip tests)
```bash
./mvnw clean package -DskipTests
```

### Build JAR (with tests)
```bash
./mvnw clean package
```

### Run Tests Only
```bash
./mvnw test
```

### Clean Build
```bash
./mvnw clean
```

### Install Dependencies
```bash
./mvnw dependency:resolve
```

## Configuration

### Database Configuration
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/course_platform
spring.datasource.username=root
spring.datasource.password=your_password
```

### Server Port
```properties
server.port=8080
```

### DevTools Configuration
```properties
# Enable/disable auto-restart
spring.devtools.restart.enabled=true

# Exclude certain paths from triggering restart
spring.devtools.restart.exclude=static/**,public/**

# Enable live reload
spring.devtools.livereload.enabled=true
```

## Endpoints

### Health Check
```bash
curl http://localhost:8080/actuator/health
```

### API Documentation
```
http://localhost:8080/swagger-ui.html
http://localhost:8080/api-docs
```

### Test API
```bash
./scripts/test-api.sh
```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 8080
lsof -i :8080

# Kill the process
kill -9 <PID>
```

### Java Version Issues
```bash
# Check Java version
java -version

# Set JAVA_HOME
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home
```

### Maven Wrapper Issues
```bash
# Make mvnw executable
chmod +x mvnw

# Or use system Maven
mvn spring-boot:run
```

### Database Connection Issues
1. Check MySQL is running: `mysql.server status`
2. Verify database exists: `mysql -u root -p -e "SHOW DATABASES;"`
3. Check credentials in `application.properties`
4. Verify port 3306 is accessible

### DevTools Not Working
1. Ensure `spring-boot-devtools` is in `pom.xml`
2. Check IDE settings for automatic compilation
3. Verify `spring.devtools.restart.enabled=true`
4. Clean and rebuild: `./mvnw clean package`

## IDE Setup

### IntelliJ IDEA
1. Enable "Build project automatically"
   - Settings → Build, Execution, Deployment → Compiler
   - Check "Build project automatically"

2. Enable "Allow auto-make to start"
   - Settings → Advanced Settings
   - Check "Allow auto-make to start even if developed application is currently running"

3. Run Configuration
   - Main class: `com.example.Application`
   - VM options: `-Dspring.devtools.restart.enabled=true`

### VS Code
1. Install "Spring Boot Extension Pack"
2. Install "Java Extension Pack"
3. Use Spring Boot Dashboard to run
4. Auto-restart works out of the box

### Eclipse
1. Enable "Build Automatically"
   - Project → Build Automatically
2. Install Spring Tools
3. Run as "Spring Boot App"

## Performance Tips

### Development Mode
- Use DevTools for faster restarts
- Disable unnecessary features in dev profile
- Use H2 database for faster startup (optional)
- Reduce logging level

### Production Mode
- Build with `-DskipTests` for faster builds
- Use production profile
- Enable caching
- Optimize JVM settings:
  ```bash
  java -Xms512m -Xmx2048m -jar target/course-platform-1.0.0.jar
  ```

## Scripts Summary

| Script | Purpose | Usage |
|--------|---------|-------|
| `dev-backend.sh` | Run in dev mode with auto-restart | `./scripts/dev-backend.sh` |
| `build-jar.sh` | Build production JAR | `./scripts/build-jar.sh` |
| `run-jar.sh` | Run production JAR | `./scripts/run-jar.sh` |
| `test-api.sh` | Test API endpoints | `./scripts/test-api.sh` |

## Next Steps

1. **Start Development**: `./scripts/dev-backend.sh`
2. **Make Changes**: Edit Java files, they'll auto-restart
3. **Test API**: Use Swagger UI or `./scripts/test-api.sh`
4. **Build for Production**: `./scripts/build-jar.sh`
5. **Deploy**: `./scripts/run-jar.sh`

## Additional Resources

- [Spring Boot DevTools Documentation](https://docs.spring.io/spring-boot/docs/current/reference/html/using.html#using.devtools)
- [Spring Boot Maven Plugin](https://docs.spring.io/spring-boot/docs/current/maven-plugin/reference/htmlsingle/)
- [Spring Boot Actuator](https://docs.spring.io/spring-boot/docs/current/reference/html/actuator.html)
