package com.venturespark.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScoreBreakdown {
    private Integer marketSize;
    private Integer feasibility;
    private Integer differentiation;
    private Integer monetization;
    private Integer timing;
}
