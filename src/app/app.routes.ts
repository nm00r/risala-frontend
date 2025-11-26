import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { CoursesComponent } from './components/courses/courses.component';
import { CourseDetailsComponent } from './components/courses/course-details/course-details.component';
import { ExamComponent } from './components/exam/exam.component';
import { QuizComponent } from './components/exam/quiz/quiz.component';
import { ResultComponent } from './components/exam/result/result.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },  
  { path: 'signup', component: SignupComponent },
   { path: 'course', component: CoursesComponent },
    { path: 'course-details', component: CourseDetailsComponent },
      { path: 'exams', component: ExamComponent },
  { path: 'exam/:id', component: QuizComponent },
  { path: 'exam-result', component: ResultComponent }
];

