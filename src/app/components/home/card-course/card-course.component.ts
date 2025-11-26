import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

export interface Course {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl: string;
  level?: string;
  lessonsCount?: number;
  duration?: string;
  priceLabel?: string;
  badge?: string;
  instructor?: {
    name: string;
    avatarUrl: string;
  };
}

@Component({
  selector: 'app-card-course',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './card-course.component.html',
  styleUrl: './card-course.component.scss'
})
export class CardCourseComponent {
  @Input() course!: Course;
}