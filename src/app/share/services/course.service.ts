import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface InstructorAPI {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  gender?: string;
  phoneNumber: string;
  courses: string[];
}

export interface CourseAPI {
  id: string;
  title: string;
  description: string;
  typeStatus: string;
  imageUrl: string;
  contentType: string;
  startDate: string;
  endDate: string;
  price: number;
  instructorId: string;
  instructor?: InstructorAPI;
  modules?: ModuleAPI[];
  courseDetails?: string;
}

export interface ModuleAPI {
  id: string;
  title: string;
  description: string;
  lectures?: LectureAPI[];
}

export interface LectureAPI {
  id: string;
  title: string;
  scheduledAt: string;
  duration?: string;
  isLocked?: boolean;
}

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
  modules?: Module[];
  contentType?: string;
  courseDetails?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lectures: Lecture[];
}

export interface Lecture {
  id: string;
  title: string;
  scheduledAt: string;
  duration: string;
  isLocked: boolean;
}

export interface CreateCourseRequest {
  Title: string;
  Description: string;
  TypeStatus: string;
  StartDate: string;
  EndDate: string;
  Price: number;
  InstructorId: string;
  ImageFile?: File;
  ContentType: string;
  CourseDetails?: string;
  Modules?: ModuleRequest[];
}

export interface ModuleRequest {
  title: string;
  description: string;
}

export interface LectureRequest {
  id?: string;
  title: string;
  scheduledAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private apiUrl = 'https://nafzill-001-site1.ltempurl.com/api/Courses';

  constructor(private http: HttpClient) { }

  getAllCourses(): Observable<Course[]> {
    return this.http.get<CourseAPI[]>(this.apiUrl).pipe(
      map(courses => courses.map(course => this.transformCourse(course)))
    );
  }

  getCourseById(id: string): Observable<Course> {
    return this.http.get<CourseAPI>(`${this.apiUrl}/${id}`).pipe(
      map(course => this.transformCourse(course))
    );
  }

  getAllInstructors(): Observable<InstructorAPI[]> {
    return this.http.get<InstructorAPI[]>('https://nafzill-001-site1.ltempurl.com/api/Instructors');
  }

  getInstructorById(id: string): Observable<InstructorAPI> {
    return this.http.get<InstructorAPI>(`https://nafzill-001-site1.ltempurl.com/api/Instructors/${id}`);
  }

  getModuleById(id: string): Observable<ModuleAPI> {
    return this.http.get<ModuleAPI>(`${this.apiUrl}/Module/${id}`);
  }

  createCourse(formData: FormData): Observable<CourseAPI> {
    return this.http.post<CourseAPI>(this.apiUrl, formData);
  }

  createCourseWithContent(formData: FormData): Observable<CourseAPI> {
    return this.http.post<CourseAPI>(`${this.apiUrl}/create-with-content`, formData);
  }

  updateCourse(id: string, courseData: Partial<CourseAPI>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, courseData);
  }

  deleteCourse(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  createModule(courseId: string, module: ModuleRequest): Observable<ModuleAPI> {
    return this.http.post<ModuleAPI>(`${this.apiUrl}/${courseId}/modules`, module);
  }

  createLecture(courseId: string, moduleId: string, lecture: LectureRequest): Observable<LectureAPI> {
    return this.http.post<LectureAPI>(`${this.apiUrl}/${courseId}/modules/${moduleId}/lectures`, lecture);
  }

  private transformCourse(apiCourse: CourseAPI): Course {
    const startDate = new Date(apiCourse.startDate);
    const endDate = new Date(apiCourse.endDate);
    
    const startMonth = startDate.toLocaleDateString('ar-SA', { month: 'long' });
    const endMonth = endDate.toLocaleDateString('ar-SA', { month: 'long' });
    const startDay = startDate.getDate();
    const endDay = endDate.getDate();

    const totalLectures = apiCourse.modules?.reduce((sum, module) => 
      sum + (module.lectures?.length || 0), 0) || 0;

    const instructorName = apiCourse.instructor 
      ? `${apiCourse.instructor.firstName} ${apiCourse.instructor.lastName}`
      : 'المدرب';

    return {
      id: apiCourse.id,
      title: apiCourse.title,
      subtitle: apiCourse.description,
      description: apiCourse.description,
      imageUrl: apiCourse.imageUrl || 'assets/img/a20b35f8262e85dbc4105a49ab71dfe5c324f794.png',
      duration: `يبدأ ${startDay} ${startMonth} و ينتهي ${endDay} ${endMonth}`,
      lessonsCount: totalLectures,
      priceLabel: `${apiCourse.price} ر.س`,
      badge: apiCourse.typeStatus === 'Active' ? 'متوفر مسجل' : 'غير متاح',
      instructor: {
        name: instructorName,
        avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(instructorName)}&background=0D8ABC&color=fff&size=50`
      },
      modules: apiCourse.modules?.map(module => this.transformModule(module)),
      contentType: apiCourse.contentType,
      courseDetails: apiCourse.courseDetails
    };
  }

  private transformModule(apiModule: ModuleAPI): Module {
    return {
      id: apiModule.id,
      title: apiModule.title,
      description: apiModule.description,
      lectures: apiModule.lectures?.map(lecture => this.transformLecture(lecture)) || []
    };
  }

  private transformLecture(apiLecture: LectureAPI): Lecture {
    return {
      id: apiLecture.id,
      title: apiLecture.title,
      scheduledAt: apiLecture.scheduledAt,
      duration: apiLecture.duration || '15:00',
      isLocked: apiLecture.isLocked !== undefined ? apiLecture.isLocked : true
    };
  }
}