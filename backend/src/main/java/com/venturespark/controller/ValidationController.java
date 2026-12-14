package com.venturespark.controller;

import com.venturespark.dto.ValidationRequest;
import com.venturespark.dto.ValidationResponse;
import com.venturespark.service.ValidationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;
import java.util.UUID;
import org.springframework.security.web.csrf.CsrfToken;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ValidationController {

    private final ValidationService validationService;

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, String>> providerError(ResponseStatusException error) {
        return ResponseEntity.status(error.getStatusCode())
                .body(Map.of("message", error.getReason() == null ? "Validation failed." : error.getReason()));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> invalidIdea() {
        return ResponseEntity.badRequest().body(Map.of("message", "Enter an idea between 20 and 2,000 characters."));
    }

    @GetMapping("/csrf")
    public Map<String, String> csrf(CsrfToken token) {
        return token == null ? Map.of() : Map.of("header", token.getHeaderName(), "token", token.getToken());
    }

    @PostMapping("/validate")
    public ValidationResponse validate(@Valid @RequestBody ValidationRequest request) {
        return validationService.validateIdea(request.getIdea());
    }

    @GetMapping("/history")
    public Page<ValidationResponse> getHistory(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return validationService.getHistory(page, size);
    }

    @GetMapping("/history/{id}")
    public ValidationResponse getById(@PathVariable UUID id) {
        return validationService.getById(id);
    }

    @DeleteMapping("/history/{id}")
    public ResponseEntity<Void> deleteById(@PathVariable UUID id) {
        validationService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
