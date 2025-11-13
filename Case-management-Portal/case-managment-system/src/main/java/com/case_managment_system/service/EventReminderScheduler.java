package com.case_managment_system.service;
import com.case_managment_system.entity.EventEntity;
import com.case_managment_system.repository.EventRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

@Component
public class EventReminderScheduler {

    @Autowired
    private EventRepository eventRepository;

    // ⏰ Har din subah 8 baje chalega
    @Scheduled(cron = "0 0 8 * * *")
    @Transactional
    public void sendReminders() {
        LocalDate today = LocalDate.now();
        List<EventEntity> todayEvents = eventRepository.findByDate(today);

        for (EventEntity event : todayEvents) {
            // yahan notification logic daalo (email, sms, firebase)
            System.out.println("🔔 Reminder: Today is " + event.getTitle() + " [" + event.getType() + "]");
        }
    }
}
