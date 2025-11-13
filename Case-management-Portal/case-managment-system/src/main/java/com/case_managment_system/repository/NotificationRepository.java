package com.case_managment_system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.case_managment_system.entity.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByRecipientIdOrderByTimestampDesc(Long recipientId);
}
