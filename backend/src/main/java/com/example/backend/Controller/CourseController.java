package com.example.backend.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import com.example.backend.Models.CourseModel;
import com.example.backend.Repo.CourseRepo;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@CrossOrigin("*")
public class CourseController 
{
    @Autowired
    CourseRepo courseRepo;

    @GetMapping("/api/courses")
    public List<CourseModel> allCourses() 
    {
        return courseRepo.findAll();
    }

    @PostMapping("/api/courses")
    public String addCourse(@RequestBody CourseModel course)
    {
        courseRepo.save(course);
        return "Course added successfully";
    }
}
