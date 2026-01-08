#!/bin/bash

# Script to build the Spring Boot JAR file

echo "🔨 Building Spring Boot JAR file..."
echo ""

# Set Java home if needed
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home

# Clean and build
./mvnw clean package -DskipTests

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Build successful!"
    echo "📦 JAR file location: target/course-platform-1.0.0.jar"
    echo ""
    echo "To run the JAR file, use:"
    echo "  ./scripts/run-jar.sh"
else
    echo ""
    echo "❌ Build failed!"
    exit 1
fi
