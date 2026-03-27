package com.cloudbox.controller;

import com.cloudbox.model.User;
import com.cloudbox.service.AuthService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    // REGISTER

    @PostMapping("/register")
    public User register(
            @RequestBody User user) {

        return authService.registerUser(
                user.getName(),
                user.getEmail(),
                user.getPassword(),
                user.getAge(),
                user.getPhoneNumber()
        );

    }

    // LOGIN

    @PostMapping("/login")
    public Map<String, Object> loginUser(
            @RequestBody User user) {

        Map<String, Object> response =
                new HashMap<>();

        User existingUser =
                authService.loginUser(
                        user.getEmail(),
                        user.getPassword()
                );

        if (existingUser != null) {

            response.put(
                    "status",
                    "SUCCESS"
            );

            response.put(
                    "role",
                    existingUser.getRole()
            );

            response.put(
                    "userId",
                    existingUser.getId()
            );

            response.put("name", existingUser.getName());

        } else {

            response.put(
                    "status",
                    "INVALID"
            );

        }

        return response;

    }

}