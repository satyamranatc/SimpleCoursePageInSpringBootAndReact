package com.example.backend.Repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.Models.CourseModel;

public interface CourseRepo extends JpaRepository<CourseModel, Long> {
    
}
