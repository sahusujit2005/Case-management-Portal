

package com.case_managment_system.service;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.case_managment_system.dto.ProfileDTO;
import com.case_managment_system.entity.Profile;
import com.case_managment_system.entity.User;
import com.case_managment_system.repository.ProfileRepository;
import com.case_managment_system.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProfileService {
    private final ProfileRepository profileRepository;
    private final UserRepository userRepository;

    @Value("${file.upload-dir}")
    private String uploadDir;

    public ProfileDTO saveOrUpdate(Long userId, ProfileDTO dto) {
        Profile profile = profileRepository.findByUserId(userId).orElse(new Profile());
        profile.setFullName(dto.getFullName());
        profile.setPhone(dto.getPhone());
        profile.setGender(dto.getGender());
        profile.setAddress(dto.getAddress());

        if (profile.getUser() == null) {
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            profile.setUser(user);
        }

        return mapToDTO(profileRepository.save(profile));
    }

    public String uploadImage(Long id, MultipartFile file) {
        try {
            Profile profile = profileRepository.findById(id).orElseThrow();

            // Create upload directory if it doesn't exist
            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            // Generate unique filename
            String originalFilename = file.getOriginalFilename();
            String fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));
            String fileName = UUID.randomUUID() + fileExtension;
            
            // Save file
            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            // Update profile with image path
            profile.setImagePath("/api/profile/image/" + fileName);
            profileRepository.save(profile);
            
            return fileName;
        } catch (Exception e) {
            throw new RuntimeException("Failed to upload image: " + e.getMessage());
        }
    }

    public ProfileDTO getByUserId(Long userId) {
        Profile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        return mapToDTO(profile);
    }

    public ProfileDTO getByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    
        Profile profile = profileRepository.findByUserId(user.getId())
                .orElseGet(() -> {
                    Profile newProfile = new Profile();
                    newProfile.setUser(user);
                    return profileRepository.save(newProfile);
                });
    
        return mapToDTO(profile);
    }
     
    private ProfileDTO mapToDTO(Profile p) {
        return ProfileDTO.builder()
                .id(p.getId())
                .fullName(p.getFullName())
                .phone(p.getPhone())
                .gender(p.getGender())
                .address(p.getAddress())
                .imageUrl(p.getImagePath())
                .email(p.getUser().getEmail())
                .build();
    }
}