package com.skillforge.controller;

import com.skillforge.entity.Quiz;
import com.skillforge.service.QuizService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quizzes")
@CrossOrigin(origins="http://localhost:3000")
public class QuizController {

    @Autowired
    private QuizService quizService;

    @PostMapping
    public Quiz createQuiz(@RequestBody Quiz quiz){
        return quizService.saveQuiz(quiz);
    }

    @GetMapping("/course/{courseId}")
    public List<Quiz> getQuizByCourse(@PathVariable Long courseId){
        return quizService.getQuizByCourse(courseId);
    }
}