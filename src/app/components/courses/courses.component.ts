import { Component, OnInit } from '@angular/core';
import { CardCourseComponent } from '../home/card-course/card-course.component';
import { CommonModule } from '@angular/common';
import { FaqComponent } from "../home/faq/faq.component";
import { TestimonialsComponent } from "../home/testimonials/testimonials.component";
import { FormsModule } from '@angular/forms';
import { Course, CourseService } from '../../share/services/course.service';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CardCourseComponent, CommonModule, FaqComponent, TestimonialsComponent, FormsModule],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.scss'
})
export class CoursesComponent implements OnInit {
  activeTab: string = 'all';
  searchQuery: string = '';
  isLoading: boolean = true;

  tabs = [
    { id: 'all', label: 'الكل', count: 0 },
    { id: 'guidance', label: 'التوجيه والارشاد', count: 0 },
    { id: 'psychology', label: 'علم النفس', count: 0 },
    { id: 'general', label: 'التربوي العام', count: 0 }
  ];

  allCourses: Course[] = [];
  courses: Course[] = [];
  courses2: Course[] = [];
  courses3: Course[] = [];

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courseService.getAllCourses().subscribe({
      next: (data) => {
        this.allCourses = data;
        this.distributeCourses();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading courses:', error);
        this.isLoading = false;
      }
    });
  }

  distributeCourses(): void {
    const total = this.allCourses.length;
    const thirdSize = Math.ceil(total / 3);
    
    this.courses = this.allCourses.slice(0, thirdSize);
    this.courses2 = this.allCourses.slice(thirdSize, thirdSize * 2);
    this.courses3 = this.allCourses.slice(thirdSize * 2);

    this.tabs[0].count = total;
    this.tabs[1].count = this.courses.length;
    this.tabs[2].count = this.courses2.length;
    this.tabs[3].count = this.courses3.length;
  }

  setActiveTab(tabId: string) {
    this.activeTab = tabId;
    
    const sectionMap: { [key: string]: string } = {
      'guidance': 'guidance-section',
      'psychology': 'psychology-section',
      'general': 'general-section'
    };
    
    if (tabId !== 'all' && sectionMap[tabId]) {
      const element = document.getElementById(sectionMap[tabId]);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (tabId === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  onSearch() {
    if (!this.searchQuery.trim()) {
      this.distributeCourses();
      return;
    }

    const query = this.searchQuery.toLowerCase();
    const filtered = this.allCourses.filter(course => 
      course.title.toLowerCase().includes(query) ||
      course.description?.toLowerCase().includes(query) ||
      course.instructor?.name.toLowerCase().includes(query)
    );
    
    this.courses = filtered;
    this.courses2 = [];
    this.courses3 = [];
    
    this.tabs[0].count = filtered.length;
    this.tabs[1].count = filtered.length;
    this.tabs[2].count = 0;
    this.tabs[3].count = 0;
  }
}