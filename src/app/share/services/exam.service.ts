import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Answer {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  text: string;
  answers: Answer[];
  selectedAnswer?: string;
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  courseId: string;
  durationMinutes: number;
  startDate: string;
  endDate: string;
  questions: Question[];
}

export interface ExamResult {
  id: string;
  studentId: string;
  examId: string;
  startTime: string;
  endTime?: string;
  score?: number;
  answers: StudentAnswer[];
}

export interface StudentAnswer {
  questionId: string;
  answerId: string;
}

export interface StartExamRequest {
  studentId: string;
  examId: string;
}

export interface SubmitExamRequest {
  examResultId: string;
}

@Injectable({
  providedIn: 'root'
})
export class ExamService {
  private baseUrl = 'https://nafzill-001-site1.ltempurl.com/api';
  
  constructor(private http: HttpClient) {}

  getAllExams(): Observable<Exam[]> {
    return this.http.get<Exam[]>(`${this.baseUrl}/Exams`);
  }

  getExamById(id: string): Observable<Exam> {
    return this.http.get<Exam>(`${this.baseUrl}/Exams/${id}`);
  }

  getExamsByCourse(courseId: string): Observable<Exam[]> {
    return this.http.get<Exam[]>(`${this.baseUrl}/Exams/ByCourse/${courseId}`);
  }

  getAllQuestions(): Observable<Question[]> {
    return this.http.get<Question[]>(`${this.baseUrl}/Questions`);
  }

  getQuestionById(id: string): Observable<Question> {
    return this.http.get<Question>(`${this.baseUrl}/Questions/${id}`);
  }

  getAnswersByQuestion(questionId: string): Observable<Answer[]> {
    return this.http.get<Answer[]>(`${this.baseUrl}/Answers/ByQuestion/${questionId}`);
  }

  startExam(request: StartExamRequest): Observable<ExamResult> {
    return this.http.post<ExamResult>(`${this.baseUrl}/ExamResults/start`, request);
  }

  submitExam(request: SubmitExamRequest): Observable<ExamResult> {
    return this.http.post<ExamResult>(`${this.baseUrl}/ExamResults/submit-exam`, request);
  }

  getStudentExamResults(studentId: string): Observable<ExamResult[]> {
    return this.http.get<ExamResult[]>(`${this.baseUrl}/ExamResults/student/${studentId}`);
  }

  getExamResult(examResultId: string): Observable<ExamResult> {
    return this.http.get<ExamResult>(`${this.baseUrl}/ExamResults/${examResultId}`);
  }
}