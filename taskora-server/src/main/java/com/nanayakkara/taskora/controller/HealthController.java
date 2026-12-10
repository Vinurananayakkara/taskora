package com.nanayakkara.taskora.controller;

import com.nanayakkara.taskora.response.ApiResponse;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/health")
public class HealthController {
    @GetMapping
    public ApiResponse<Map<String, String>> health() {
        return ApiResponse.ok("Taskora API is running", Map.of("application", "taskora-server", "status", "UP"));
    }
}
