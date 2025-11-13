package com.case_managment_system.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class DocumentResponseDTO {
    private String fileName;
    private String fileType;
    private String filePath;  
}
