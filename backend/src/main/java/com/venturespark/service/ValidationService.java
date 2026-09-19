package com.venturespark.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.venturespark.dto.ScoreBreakdown;
import com.venturespark.dto.ValidationResponse;
import com.venturespark.model.ValidationRecord;
import com.venturespark.repository.ValidationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ValidationService {

    private final ValidationRepository validationRepository;
    private final GroqService groqService;
    private final ObjectMapper objectMapper;

    public ValidationResponse validateIdea(String idea) {
        GroqService.GroqAnalysis analysis = groqService.analyzeIdea(idea);

        String scoreBreakdownJson;
        try {
            scoreBreakdownJson = objectMapper.writeValueAsString(analysis.scoreBreakdown);
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Failed to serialize score breakdown", e);
        }

        ValidationRecord record = ValidationRecord.builder()
                .idea(idea)
                .problem(analysis.problem)
                .targetAudience(analysis.targetAudience)
                .marketOpportunity(analysis.marketOpportunity)
                .competitors(analysis.competitors)
                .risks(analysis.risks)
                .revenueModel(analysis.revenueModel)
                .mvpRoadmap(analysis.mvpRoadmap)
                .score(analysis.score)
                .scoreBreakdown(scoreBreakdownJson)
                .build();

        record = validationRepository.save(record);

        return mapToResponse(record);
    }

    public Page<ValidationResponse> getHistory(int page, int size) {
        return validationRepository.findAllByOrderByCreatedAtDesc(PageRequest.of(page, size))
                .map(this::mapToResponse);
    }

    public ValidationResponse getById(UUID id) {
        ValidationRecord record = validationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Validation record not found"));
        return mapToResponse(record);
    }

    public void deleteById(UUID id) {
        validationRepository.deleteById(id);
    }

    private ValidationResponse mapToResponse(ValidationRecord record) {
        ScoreBreakdown scoreBreakdown = null;
        try {
            if (record.getScoreBreakdown() != null) {
                scoreBreakdown = objectMapper.readValue(record.getScoreBreakdown(), ScoreBreakdown.class);
            }
        } catch (JsonProcessingException e) {
            // handle gracefully
        }

        return ValidationResponse.builder()
                .id(record.getId())
                .idea(record.getIdea())
                .problem(record.getProblem())
                .targetAudience(record.getTargetAudience())
                .marketOpportunity(record.getMarketOpportunity())
                .competitors(record.getCompetitors())
                .risks(record.getRisks())
                .revenueModel(record.getRevenueModel())
                .mvpRoadmap(record.getMvpRoadmap())
                .score(record.getScore())
                .scoreBreakdown(scoreBreakdown)
                .createdAt(record.getCreatedAt())
                .build();
    }
}
