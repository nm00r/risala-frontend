import { CommonModule } from '@angular/common';
import { CardCourseComponent } from './card-course/card-course.component';
import { HeroComponent } from './hero/hero.component';
import { Component, OnInit } from '@angular/core';
import { TestimonialsComponent } from './testimonials/testimonials.component';
import { FaqComponent } from "./faq/faq.component";
import { RouterLink } from '@angular/router';
import { Course, CourseService } from '../../share/services/course.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeroComponent, CardCourseComponent, TestimonialsComponent, FaqComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  courses: Course[] = [];
  displayedCourses: Course[] = [];
  isLoading: boolean = true;

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courseService.getAllCourses().subscribe({
      next: (data) => {
        this.courses = data;
        this.displayedCourses = this.courses.slice(0, 3);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading courses:', error);
        this.isLoading = false;
      }
    });
  }
}