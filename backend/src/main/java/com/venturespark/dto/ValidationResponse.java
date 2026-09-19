package com.venturespark.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ValidationResponse {
    private UUID id;
    private String idea;
    private String problem;
    private String targetAudience;
    private String marketOpportunity;
    private String competitors;
    private String risks;
    private String revenueModel;
    private String mvpRoadmap;
    private Integer score;
    private ScoreBreakdown scoreBreakdown;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime createdAt;
}
