package com.cloudbox.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@Service
public class CloudinaryService {

    @Autowired
    private Cloudinary cloudinary;

    public String uploadFile(
            MultipartFile file)
            throws Exception {

        Map uploadResult =
                cloudinary.uploader().upload(
                        file.getBytes(),
                        ObjectUtils.asMap(
                                "resource_type",
                                "auto",
                                "access_mode",
                                "public"
                        )
                );

        return uploadResult
                .get("secure_url")
                .toString();

    }

    public void deleteFile(String fileUrl)
            throws Exception {

        String publicId =
                fileUrl.substring(
                        fileUrl.lastIndexOf("/") + 1,
                        fileUrl.lastIndexOf(".")
                );

        cloudinary.uploader().destroy(
                publicId,
                ObjectUtils.asMap(
                        "resource_type",
                        "auto"
                )
        );

    }

}