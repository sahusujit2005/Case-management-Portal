// package com.case_managment_system.service;

// import java.io.IOException;
// import java.nio.file.Files;
// import java.nio.file.Path;
// import java.nio.file.Paths;
// import java.nio.file.StandardCopyOption;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.stereotype.Service;
// import org.springframework.util.StringUtils;
// import org.springframework.web.multipart.MultipartFile;

// import com.case_managment_system.Exception.FileStorageException;


// @Service
// public class FileStorageService {

//     private final Path fileStorageLocation;

//     @Autowired
//     public FileStorageService(@Value("${file.upload-dir}") String uploadDir) {
//         this.fileStorageLocation = Paths.get(uploadDir).toAbsolutePath().normalize();
//     }

//     public String storeFile(MultipartFile file) throws IOException {
//         // Create the directory if it doesn't exist
//         if (!Files.exists(fileStorageLocation)) {
//             Files.createDirectories(fileStorageLocation);
//         }

//         // Normalize file name to avoid issues with special characters
//         String fileName = StringUtils.cleanPath(file.getOriginalFilename());

//         // Check if file name contains invalid characters
//         if (fileName.contains("..")) {
//             throw new FileStorageException("Sorry! Filename contains invalid path sequence " + fileName);
//         }

//         // Create path for the file and copy the file
//         Path targetLocation = fileStorageLocation.resolve(fileName);
//         Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

//         return targetLocation.toString();  // Return file path
//     }
// }
