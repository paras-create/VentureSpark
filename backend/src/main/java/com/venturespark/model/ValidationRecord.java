package com.venturespark.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "validations")
public class ValidationRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(columnDefinition = "TEXT")
    private String idea;

    @Column(columnDefinition = "TEXT")
    private String problem;

    @Column(name = "target_audience", columnDefinition = "TEXT")
    private String targetAudience;

    @Column(name = "market_opportunity", columnDefinition = "TEXT")
    private String marketOpportunity;

    @Column(columnDefinition = "TEXT")
    private String competitors;

    @Column(columnDefinition = "TEXT")
    private String risks;

    @Column(name = "revenue_model", columnDefinition = "TEXT")
    private String revenueModel;

    @Column(name = "mvp_roadmap", columnDefinition = "TEXT")
    private String mvpRoadmap;

    private Integer score;

    @Column(name = "score_breakdown", columnDefinition = "TEXT")
    private String scoreBreakdown;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
