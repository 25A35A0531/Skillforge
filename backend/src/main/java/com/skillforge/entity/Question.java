// package com.skillforge.entity;

// import jakarta.persistence.*;

// @Entity
// @Table(name="questions")
// public class Question {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     private String question;

//     private String optionA;
//     private String optionB;
//     private String optionC;
//     private String optionD;

//     private String correctAnswer;

//     private String hint;

//     @ManyToOne
//     @JoinColumn(name="quiz_id")
//     private Quiz quiz;

//     public Question(){}

//     public Long getId() { return id; }

//     public String getQuestion() { return question; }

//     public void setQuestion(String question) {
//         this.question = question;
//     }

//     public String getOptionA() { return optionA; }
//     public void setOptionA(String optionA) { this.optionA = optionA; }

//     public String getOptionB() { return optionB; }
//     public void setOptionB(String optionB) { this.optionB = optionB; }

//     public String getOptionC() { return optionC; }
//     public void setOptionC(String optionC) { this.optionC = optionC; }

//     public String getOptionD() { return optionD; }
//     public void setOptionD(String optionD) { this.optionD = optionD; }

//     public String getCorrectAnswer() { return correctAnswer; }
//     public void setCorrectAnswer(String correctAnswer) { this.correctAnswer = correctAnswer; }

//     public String getHint() { return hint; }
//     public void setHint(String hint) { this.hint = hint; }

//     public Quiz getQuiz() { return quiz; }

//     public void setQuiz(Quiz quiz) {
//         this.quiz = quiz;
//     }
// }

package com.skillforge.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

@Entity
@Table(name="questions")
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String question;

    private String optionA;
    private String optionB;
    private String optionC;
    private String optionD;

    private String correctAnswer;

    private String hint;

    @ManyToOne
    @JoinColumn(name="quiz_id")
    @JsonBackReference   // ⭐ ADD THIS
    private Quiz quiz;

    public Question(){}

    public Long getId() { return id; }

    public String getQuestion() { return question; }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getOptionA() { return optionA; }
    public void setOptionA(String optionA) { this.optionA = optionA; }

    public String getOptionB() { return optionB; }
    public void setOptionB(String optionB) { this.optionB = optionB; }

    public String getOptionC() { return optionC; }
    public void setOptionC(String optionC) { this.optionC = optionC; }

    public String getOptionD() { return optionD; }
    public void setOptionD(String optionD) { this.optionD = optionD; }

    public String getCorrectAnswer() { return correctAnswer; }
    public void setCorrectAnswer(String correctAnswer) { this.correctAnswer = correctAnswer; }

    public String getHint() { return hint; }
    public void setHint(String hint) { this.hint = hint; }

    public Quiz getQuiz() { return quiz; }

    public void setQuiz(Quiz quiz) {
        this.quiz = quiz;
    }
}