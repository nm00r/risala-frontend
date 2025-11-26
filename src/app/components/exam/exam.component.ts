import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { Exam, ExamService } from '../../share/services/exam.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TestimonialsComponent } from "../home/testimonials/testimonials.component";
import { FaqComponent } from "../home/faq/faq.component";

@Component({
  selector: 'app-exam',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, TestimonialsComponent, FaqComponent],
  templateUrl: './exam.component.html',
  styleUrl: './exam.component.scss'
})
export class ExamComponent {
  activeTab = 'available';
  selectedCategory = 'all';
  exams: Exam[] = [];
  searchTerm: string = '';
  loading = true;
  error: string | null = null;

  tabs = [
    { id: 'available', name: 'الاختبارات المتاحة' },
    { id: 'completed', name: 'الاختبارات المكتملة' },
    { id: 'upcoming', name: 'الاختبارات القادمة' }
  ];

  categories = [
    { id: 'all', name: 'كل الاختبارات' },
    { id: 'monthly', name: 'اختبارات التوجيه والإرشاد' },
    { id: 'level', name: 'اختبارات علم النفس' }
  ];

  constructor(
    private router: Router,
    private examService: ExamService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    this.loadExams();
  }

  loadExams() {
    this.loading = true;
    this.error = null;
    
    this.examService.getAllExams().subscribe({
      next: (data) => {
        this.exams = data.map(exam => ({
          ...exam,
          category: this.getCategoryFromCourse(exam.courseId),
          questionsCount: exam.questions?.length || 0,
          status: this.getExamStatus(exam),
          price: 0
        })) as any;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading exams:', err);
        this.error = 'فشل في تحميل الاختبارات. يرجى المحاولة مرة أخرى.';
        this.loading = false;
      }
    });
  }

  getCategoryFromCourse(courseId: string): 'monthly' | 'level' {
    return 'monthly';
  }

  getExamStatus(exam: Exam): 'available' | 'completed' {
    const now = new Date();
    const startDate = new Date(exam.startDate);
    const endDate = new Date(exam.endDate);
    
    if (now >= startDate && now <= endDate) {
      return 'available';
    }
    return 'completed';
  }

  filteredExams(category: string): any[] {
    let filtered = this.exams;
    
    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(exam => (exam as any).category === this.selectedCategory);
    }
    
    filtered = filtered.filter(exam => (exam as any).category === category);
    
    if (this.searchTerm) {
      filtered = filtered.filter(exam => 
        exam.title.toLowerCase().includes(this.searchTerm.toLowerCase()) || 
        exam.description?.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  }

  startExam(examId: string) {
    const studentId = this.getStudentId();
    
    this.examService.startExam({ studentId, examId }).subscribe({
      next: (result) => {
        this.router.navigate(['/exam', examId], {
          state: { examResultId: result.id }
        });
      },
      error: (err) => {
        console.error('Error starting exam:', err);
        alert('فشل في بدء الاختبار. يرجى المحاولة مرة أخرى.');
      }
    });
  }

  getStudentId(): string {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('studentId') || '3fa85f64-5717-4562-b3fc-2c963f66afa6';
    }
    return '3fa85f64-5717-4562-b3fc-2c963f66afa6';
  }

  scrollToCategory(category: string) {
    if (!isPlatformBrowser(this.platformId)) return; 

    setTimeout(() => {
      if (category === 'all') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const sectionId = `section-${category}`;
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }, 100);
  }
}