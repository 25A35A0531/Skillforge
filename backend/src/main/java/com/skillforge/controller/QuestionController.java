package com.skillforge.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.skillforge.entity.Question;
import com.skillforge.repository.QuestionRepository;

@RestController
@RequestMapping("/api/questions")
@CrossOrigin(origins = "*")
public class QuestionController {

    @Autowired
    private QuestionRepository questionRepository;

    @GetMapping("/test")
    public String test() {
        return "Question controller working";
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteQuestion(@PathVariable Long id) {
        questionRepository.deleteById(id);
        return ResponseEntity.ok("Question deleted successfully");
    }

    @PutMapping("/{id}")
    public Question updateQuestion(@PathVariable Long id, @RequestBody Question updatedQuestion) {

        Question q = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found"));

        q.setQuestion(updatedQuestion.getQuestion());
        q.setOptionA(updatedQuestion.getOptionA());
        q.setOptionB(updatedQuestion.getOptionB());
        q.setOptionC(updatedQuestion.getOptionC());
        q.setOptionD(updatedQuestion.getOptionD());
        q.setCorrectAnswer(updatedQuestion.getCorrectAnswer());
        q.setHint(updatedQuestion.getHint());

        return questionRepository.save(q);
    }
}