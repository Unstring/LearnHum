#!/bin/bash

# Script to run Spring Boot backend in development mode with auto-restart

echo "🚀 Starting Spring Boot backend in development mode..."
echo "📝 Auto-restart enabled - changes will trigger automatic restart"
echo ""

# Set Java home if needed
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home

# Run Spring Boot with Maven in development mode
./mvnw spring-boot:run \
  -Dspring-boot.run.jvmArguments="-Dspring.devtools.restart.enabled=true" \
  -Dspring-boot.run.fork=true

echo ""
echo "✅ Backend stopped"
