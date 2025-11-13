package com.case_managment_system.service;

import com.case_managment_system.dto.EventDTO;
import com.case_managment_system.entity.EventEntity;
import com.case_managment_system.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EventService {

    @Autowired
    private EventRepository eventRepository;

    public List<EventDTO> getAllEvents() {
        return eventRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public EventDTO save(EventDTO dto) {
        EventEntity entity = EventEntity.builder()
                .title(dto.getTitle())
                .type(dto.getType())
                .date(dto.getDate())
                .build();
        EventEntity saved = eventRepository.save(entity);
        return mapToDTO(saved);
    }

    private EventDTO mapToDTO(EventEntity entity) {
        return EventDTO.builder()
                .id(entity.getId())
                .title(entity.getTitle())
                .type(entity.getType())
                .date(entity.getDate())
                .build();
    }
}
