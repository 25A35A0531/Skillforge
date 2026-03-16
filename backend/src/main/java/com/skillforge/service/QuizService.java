package com.skillforge.service;

import com.skillforge.entity.*;
import com.skillforge.repository.*;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@Service
public class QuizService {

    @Autowired
    private QuizRepository quizRepository;

    public Quiz saveQuiz(Quiz quiz){

        if(quiz.getQuestions()!=null){

            for(Question q : quiz.getQuestions()){
                q.setQuiz(quiz);
            }

        }

        return quizRepository.save(quiz);
    }


    @GetMapping("/course/{courseId}")
public List<Quiz> getQuizByCourse(@PathVariable Long courseId) {
    return quizRepository.findByCourseId(courseId);
}
}