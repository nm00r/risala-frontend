import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Question, ExamService } from '../../../share/services/exam.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './result.component.html',
  styleUrl: './result.component.scss'
})
export class ResultComponent {
  examTitle = '';
  examId: string = '';
  examResultId: string = '';
  questions: Question[] = [];
  activeFilter = 'all';
  loading = true;

  filters = [
    { id: 'all', label: 'جميع الأسئلة' },
    { id: 'correct', label: 'الإجابات الصحيحة' },
    { id: 'wrong', label: 'الإجابات الخاطئة' },
    { id: 'unanswered', label: 'لم يتم الإجابة' }
  ];

  constructor(
    private router: Router,
    private examService: ExamService
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.questions = navigation.extras.state['questions'] || [];
      this.examTitle = navigation.extras.state['examTitle'] || '';
      this.examId = navigation.extras.state['examId'] || '';
      this.examResultId = navigation.extras.state['examResultId'] || '';
      this.loading = false;
    } else {
      this.router.navigate(['/exams']);
    }
  }

  ngOnInit() {}

  get totalQuestions(): number {
    return this.questions.length;
  }

  get correctAnswers(): number {
    return this.questions.filter(q => this.isCorrect(q)).length;
  }

  get wrongAnswers(): number {
    return this.questions.filter(q => q.selectedAnswer && !this.isCorrect(q)).length;
  }

  get unansweredQuestions(): number {
    return this.questions.filter(q => !q.selectedAnswer).length;
  }

  get totalScore(): number {
    return this.correctAnswers;
  }

  get maxScore(): number {
    return this.totalQuestions;
  }

  get scorePercentage(): number {
    return Math.round((this.totalScore / this.maxScore) * 100);
  }

  get gradeStatus(): string {
    const percentage = this.scorePercentage;
    if (percentage >= 90) return 'excellent';
    if (percentage >= 75) return 'good';
    if (percentage >= 50) return 'pass';
    return 'fail';
  }

  get gradeMessage(): string {
    const status = this.gradeStatus;
    if (status === 'excellent') return 'ممتاز!';
    if (status === 'good') return 'جيد جداً!';
    if (status === 'pass') return 'نجحت';
    return 'يحتاج إلى تحسين';
  }

  get gradeDescription(): string {
    const status = this.gradeStatus;
    if (status === 'excellent') return 'أداء رائع! واصل التميز';
    if (status === 'good') return 'أداء جيد، استمر في المذاكرة';
    if (status === 'pass') return 'يمكنك تحسين أدائك بمزيد من المذاكرة';
    return 'ننصحك بمراجعة المادة والمحاولة مرة أخرى';
  }

  get filteredQuestions(): Question[] {
    if (this.activeFilter === 'all') return this.questions;
    if (this.activeFilter === 'correct') 
      return this.questions.filter(q => this.isCorrect(q));
    if (this.activeFilter === 'wrong') 
      return this.questions.filter(q => q.selectedAnswer && !this.isCorrect(q));
    if (this.activeFilter === 'unanswered') 
      return this.questions.filter(q => !q.selectedAnswer);
    return this.questions;
  }

  isCorrect(question: Question): boolean {
    if (!question.selectedAnswer) return false;
    const selectedAnswer = question.answers.find(a => a.id === question.selectedAnswer);
    return selectedAnswer?.isCorrect || false;
  }

  getQuestionStatus(question: Question): string {
    if (!question.selectedAnswer) return 'unanswered-question';
    return this.isCorrect(question) ? 'correct-answer' : 'wrong-answer';
  }

  getCorrectAnswer(question: Question): string {
    const correctAnswer = question.answers.find(a => a.isCorrect);
    return correctAnswer?.text || '';
  }

  getSelectedAnswerText(question: Question): string {
    if (!question.selectedAnswer) return 'لم يتم الإجابة';
    const selectedAnswer = question.answers.find(a => a.id === question.selectedAnswer);
    return selectedAnswer?.text || '';
  }

  reviewAnswers() {
    this.activeFilter = 'all';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  backToExams() {
    this.router.navigate(['/exams']);
  }
}