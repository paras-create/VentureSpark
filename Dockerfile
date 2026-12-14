FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /build
COPY backend/pom.xml ./pom.xml
RUN mvn -B dependency:go-offline
COPY backend/src ./src
COPY frontend/index.html ./src/main/resources/static/index.html
COPY frontend/css/ ./src/main/resources/static/css/
COPY frontend/js/ ./src/main/resources/static/js/
RUN mvn -B verify

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
RUN addgroup -S app && adduser -S app -G app
COPY --from=build /build/target/*.jar app.jar
USER app
ENV VENTURESPARK_ROOT_PATH=/healthz SPRING_PROFILES_ACTIVE=render JAVA_TOOL_OPTIONS="-Xmx220m -XX:MaxMetaspaceSize=144m"
EXPOSE 10000
ENTRYPOINT ["java", "-jar", "app.jar"]
