package com.venturespark.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.venturespark.dto.ScoreBreakdown;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.URI;
import java.time.Duration;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class GroqService {

    @Value("${groq.api.key:}")
    private String groqApiKey;

    @Value("${groq.api.url}")
    private String groqApiUrl;

    @Value("${groq.model}")
    private String groqModel;

    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;

    public GroqService(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
        this.httpClient = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build();
    }

    public GroqAnalysis analyzeIdea(String idea) {
        String key = groqApiKey == null ? "" : groqApiKey.strip();
        if (key.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Live AI is not configured.");
        }

        if (!key.matches("[A-Za-z0-9_-]{1,512}")) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "The Render setting needs the raw Groq key only, with no variable name or quotes.");
        }

        String systemPrompt = """
            You are a startup idea validator. Analyze the given startup idea and return ONLY a valid JSON object (no markdown, no explanation) with exactly these fields:
            {
              "problem": "The core problem this startup solves (2-3 sentences)",
              "targetAudience": "Detailed description of ideal customers and personas (2-3 sentences)",
              "marketOpportunity": "Market size, TAM/SAM/SOM analysis, and growth potential (2-3 sentences)",
              "competitors": "Key competitors and competitive landscape (2-3 sentences)",
              "risks": "Top 3 risks and challenges with brief mitigation strategies (2-3 sentences)",
              "revenueModel": "Best monetization strategies for this startup (2-3 sentences)",
              "mvpRoadmap": "Phased MVP plan: Phase 1 (core), Phase 2 (growth), Phase 3 (scale) (3-4 sentences)",
              "score": 75,
              "scoreBreakdown": {
                "marketSize": 80,
                "feasibility": 70,
                "differentiation": 75,
                "monetization": 80,
                "timing": 70
              }
            }
            The score must be an integer 0-100. Each scoreBreakdown field must be an integer 0-100.
            """;

        Map<String, Object> requestBodyMap = new HashMap<>();
        requestBodyMap.put("model", groqModel);
        requestBodyMap.put("max_tokens", 1500);
        requestBodyMap.put("temperature", 0.7);

        Map<String, String> systemMessage = new HashMap<>();
        systemMessage.put("role", "system");
        systemMessage.put("content", systemPrompt);

        Map<String, String> userMessage = new HashMap<>();
        userMessage.put("role", "user");
        userMessage.put("content", idea);

        requestBodyMap.put("messages", List.of(systemMessage, userMessage));

        try {
            String requestBody = objectMapper.writeValueAsString(requestBodyMap);
            
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(groqApiUrl))
                    .timeout(Duration.ofSeconds(60))
                    .header("Authorization", "Bearer " + key)
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(requestBody))
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() == 401 || response.statusCode() == 403) {
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                        "Groq refused the request. Check that the key in Render is current.");
            }
            if (response.statusCode() == 429) {
                throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS,
                        "Groq rate limit reached. Try again later.");
            }
            if (response.statusCode() != 200) {
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "AI provider request failed.");
            }

            JsonNode rootNode = objectMapper.readTree(response.body());
            String content = rootNode.path("choices").path(0).path("message").path("content").asText();

            // Handle potential markdown formatting
            content = content.replaceAll("```json", "").replaceAll("```", "").trim();

            return objectMapper.readValue(content, GroqAnalysis.class);

        } catch (java.net.http.HttpTimeoutException e) {
            throw new ResponseStatusException(HttpStatus.GATEWAY_TIMEOUT, "Groq took too long to respond. Try again.");
        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Groq returned an unreadable response or could not be reached.");
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Validation was interrupted. Try again.");
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "The AI service is misconfigured.");
        }
    }

    public static class GroqAnalysis {
        public String problem;
        public String targetAudience;
        public String marketOpportunity;
        public String competitors;
        public String risks;
        public String revenueModel;
        public String mvpRoadmap;
        public Integer score;
        public ScoreBreakdown scoreBreakdown;
    }
}
