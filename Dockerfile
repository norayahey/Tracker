# Stage 1: build the JAR with Maven (skip tests here; run them separately)
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn -q -DskipTests package

# Stage 2: run the JAR on a small Java 21 runtime image
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/movietracker-backend-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
