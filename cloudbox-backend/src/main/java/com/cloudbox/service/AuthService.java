package com.cloudbox.service;

import com.cloudbox.model.User;
import com.cloudbox.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    private BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    // REGISTER USER

    public User registerUser(
            String name,
            String email,
            String password,
            String age,
            String phoneNumber) {

        User user = new User();

        user.setName(name);
        user.setEmail(email);

        // encrypt password
        user.setPassword(
                passwordEncoder.encode(password)
        );

        user.setRole("USER");

        user.setAge(age);
        user.setPhoneNumber(phoneNumber);

        return userRepository.save(user);
    }

    // LOGIN USER

    public User loginUser(
            String email,
            String password) {

        Optional<User> userOptional =
                userRepository.findByEmail(email);

        if (userOptional.isPresent()) {

            User user =
                    userOptional.get();

            if (passwordEncoder.matches(
                    password,
                    user.getPassword())) {

                return user;

            }

        }

        return null;
    }

}