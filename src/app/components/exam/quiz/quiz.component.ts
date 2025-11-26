import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExamService, Question, Exam } from '../../../share/services/exam.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.scss'
})
export class QuizComponent implements OnDestroy {
  examTitle = '';
  examId: string = '';
  examResultId: string = '';
  currentQuestionIndex = 0;
  remainingMinutes = 15;
  remainingSeconds = 0;
  questions: Question[] = [];
  loading = true;
  error: string | null = null;
  private timerInterval: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private examService: ExamService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.examId = params['id'];
      const navigation = this.router.getCurrentNavigation();
      if (navigation?.extras.state) {
        this.examResultId = navigation.extras.state['examResultId'];
      }
      this.loadExam();
    });
  }

  ngOnDestroy() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }

  loadExam() {
    this.loading = true;
    this.error = null;

    this.examService.getExamById(this.examId).subscribe({
      next: (exam: Exam) => {
        this.examTitle = exam.title;
        this.remainingMinutes = exam.durationMinutes;
        this.questions = exam.questions.map(q => ({
          ...q,
          selectedAnswer: undefined
        }));
        this.loading = false;
        this.startTimer();
      },
      error: (err) => {
        console.error('Error loading exam:', err);
        this.error = 'فشل في تحميل الاختبار. يرجى المحاولة مرة أخرى.';
        this.loading = false;
      }
    });
  }

  get currentQuestion(): Question {
    return this.questions[this.currentQuestionIndex];
  }

  get answeredCount(): number {
    return this.questions.filter(q => q.selectedAnswer).length;
  }

  startTimer() {
    this.timerInterval = setInterval(() => {
      if (this.remainingSeconds === 0) {
        if (this.remainingMinutes === 0) {
          this.submitExam();
          return;
        }
        this.remainingMinutes--;
        this.remainingSeconds = 59;
      } else {
        this.remainingSeconds--;
      }
    }, 1000);
  }

  formatTime(): string {
    const mins = this.remainingMinutes.toString().padStart(2, '0');
    const secs = this.remainingSeconds.toString().padStart(2, '0');
    return `${mins}:${secs}`;
  }

  goToQuestion(index: number) {
    this.currentQuestionIndex = index;
  }

  nextQuestion() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
    }
  }

  previousQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
    }
  }

  submitExam() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }

    const unanswered = this.questions.length - this.answeredCount;

    if (isPlatformBrowser(this.platformId)) {
      let message = unanswered > 0
        ? `لم تجب على ${unanswered} سؤال. هل أنت متأكد أنك تريد إنهاء الاختبار؟`
        : 'هل أنت متأكد أنك تريد إنهاء الاختبار؟';

      const confirmed = window.confirm(message);
      if (!confirmed) {
        this.startTimer();
        return;
      }
    }

    this.examService.submitExam({ examResultId: this.examResultId }).subscribe({
      next: (result) => {
        this.router.navigate(['/exam-result'], {
          state: { 
            questions: this.questions,
            examId: this.examId,
            examTitle: this.examTitle,
            examResultId: this.examResultId
          }
        });
      },
      error: (err) => {
        console.error('Error submitting exam:', err);
        alert('فشل في إرسال الاختبار. يرجى المحاولة مرة أخرى.');
        this.startTimer();
      }
    });
  }

  backToExams() {
    this.router.navigate(['/exams']);
  }

  getLetter(index: number): string {
    return String.fromCharCode(65 + index);
  }
}