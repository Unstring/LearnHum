#!/bin/bash

# Script to run the Spring Boot JAR file

JAR_FILE="target/course-platform-1.0.0.jar"

if [ ! -f "$JAR_FILE" ]; then
    echo "❌ JAR file not found: $JAR_FILE"
    echo "Please build the JAR first using: ./scripts/build-jar.sh"
    exit 1
fi

echo "🚀 Starting Spring Boot application from JAR..."
echo "📦 JAR file: $JAR_FILE"
echo ""

# Set Java home if needed
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home

# Run the JAR
java -jar "$JAR_FILE"

echo ""
echo "✅ Application stopped"
