package com.cloudbox.controller;

import com.cloudbox.entity.FileEntity;
import com.cloudbox.repository.FileRepository;
import com.cloudbox.service.CloudinaryService;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/files")
public class FileController {

    @Autowired
    private FileRepository fileRepository;


    @Autowired
    private CloudinaryService cloudinaryService;

    // Upload file to Cloudinary
    @PostMapping("/upload")
    public String uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam Long userId) {

        try {

            // Upload file to Cloudinary
            String fileUrl =
                    cloudinaryService.uploadFile(file);

            // Save file details in database
            FileEntity fileEntity =
                    new FileEntity();

            fileEntity.setFileName(
                    file.getOriginalFilename()
            );

            fileEntity.setFileType(
                    file.getContentType()
            );

            fileEntity.setFileUrl(
                    fileUrl
            );

            fileEntity.setUserId(
                    userId
            );

            fileEntity.setUploadTime(
                    LocalDateTime.now()
            );

            fileRepository.save(
                    fileEntity
            );

            return "File uploaded to Cloudinary successfully";

        } catch (Exception e) {

            e.printStackTrace();

            return "Error: " + e.getMessage();

        }
    }

    // Get files for a specific user
    @GetMapping("/user/{userId}")
    public List<FileEntity> getUserFiles(
            @PathVariable Long userId) {

        return fileRepository
                .findByUserId(userId);

    }


    @DeleteMapping("/{fileId}")
    public String deleteFile(
            @PathVariable Long fileId) {

        try {

            FileEntity file =
                    fileRepository
                            .findById(fileId)
                            .orElse(null);

            if (file == null) {

                return "File not found";

            }

            // Delete from Cloudinary

            cloudinaryService.deleteFile(
                    file.getFileUrl()
            );

            // Delete from database

            fileRepository.deleteById(
                    fileId
            );

            return "File deleted successfully";

        } catch (Exception e) {

            e.printStackTrace();

            return "Error deleting file";

        }

    }
}