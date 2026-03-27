package com.cloudbox.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

import com.cloudbox.repository.UserRepository;
import com.cloudbox.repository.FileRepository;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class DashboardController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FileRepository fileRepository;

    @GetMapping("/stats")
    public Map<String, Object> getDashboardStats() {

        Map<String, Object> stats = new HashMap<>();

        long totalUsers = userRepository.count();

        long totalFiles = fileRepository.count();

        double storageUsed = totalFiles * 2.5;

        stats.put("totalUsers", totalUsers);

        stats.put("totalFiles", totalFiles);

        stats.put("storageUsed", storageUsed);

        return stats;
    }

}