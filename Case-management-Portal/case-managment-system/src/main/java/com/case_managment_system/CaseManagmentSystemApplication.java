package com.case_managment_system;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@EnableScheduling
@SpringBootApplication
public class CaseManagmentSystemApplication {

	public static void main(String[] args) {
		SpringApplication.run(CaseManagmentSystemApplication.class, args);
	}

}
