import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TestimonialsComponent } from "../../home/testimonials/testimonials.component";
import { FaqComponent } from "../../home/faq/faq.component";

interface CourseSection {
  title: string;
  lectures: Lecture[];
}

interface Lecture {
  title: string;
  duration: string;
  isLocked: boolean;
}

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, TestimonialsComponent, FaqComponent],
  templateUrl: './course-details.component.html',
  styleUrl: './course-details.component.scss'
})
export class CourseDetailsComponent {
  courseData = {
    instructor: 'أ/ احمد احمد',
    instructorImage: 'https://ui-avatars.com/api/?name=احمد+احمد&background=0D8ABC&color=fff&size=50',
    title: 'دورة الإعداد الكامل لاختبار الرخصة المهنية',
    description: 'دورات لإجتياز اختبار الرخصة المهنية التخصصية والعامة',
    duration: '15 دقيقة',
    price: '10 ريال',
    rating: 4.5,
    reviews: 329,
    students: 1067,
    videoUrl: 'https://example.com/video.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop',
    introTitle: 'مقدمة',
    introDescription: 'مقدمة بسيطة عن الدورة وما سيتم تقديمه من محتوى تعليمي متميز',
    sections: [
      {
        title: 'القسم الأول',
        questions: [
          'مفهوم التعليم الجامع',
          'مفهوم التعليم الجامع'
        ]
      },
      {
        title: 'المعايير المهنية',
        questions: [
          'الممارسة المهنية الأخلاقية',
          'القيم والمسؤوليات المهنية'
        ]
      },
      {
        title: 'المعايير التخصصية',
        questions: [
          'المعرفة بالمحتوى التخصصي',
          'استراتيجيات التدريس'
        ]
      }
    ]
  };

  courseContent = {
    totalHours: '5 أقسام • 45 محاضرة • 12 ساعة من المحتوى المسجل',
    sections: [
      {
        title: 'مقدمة الدورة',
        lectures: [
          { title: 'مرحباً بك في الدورة', duration: '5:30', isLocked: false },
          { title: 'نظرة عامة على المحتوى', duration: '12:45', isLocked: false },
          { title: 'كيفية الاستفادة من الدورة', duration: '8:20', isLocked: true }
        ]
      },
      {
        title: 'المعايير المهنية',
        lectures: [
          { title: 'الممارسة المهنية الأخلاقية', duration: '15:00', isLocked: true },
          { title: 'القيم والمسؤوليات المهنية', duration: '18:30', isLocked: true },
          { title: 'التطوير المهني المستمر', duration: '20:15', isLocked: true }
        ]
      },
      {
        title: 'المعايير التخصصية',
        lectures: [
          { title: 'المعرفة بالمحتوى التخصصي', duration: '22:40', isLocked: true },
          { title: 'استراتيجيات التدريس', duration: '25:10', isLocked: true },
          { title: 'إدارة الصف والبيئة التعليمية', duration: '19:55', isLocked: true }
        ]
      },
      {
        title: 'التقييم والاختبارات',
        lectures: [
          { title: 'أنواع التقييم', duration: '16:30', isLocked: true },
          { title: 'استراتيجيات الاختبار', duration: '21:00', isLocked: true },
          { title: 'تحليل نتائج التقييم', duration: '14:45', isLocked: true }
        ]
      },
      {
        title: 'نماذج اختبارات تجريبية',
        lectures: [
          { title: 'اختبار تجريبي 1', duration: '45:00', isLocked: true },
          { title: 'اختبار تجريبي 2', duration: '45:00', isLocked: true },
          { title: 'مراجعة الإجابات النموذجية', duration: '30:00', isLocked: true }
        ]
      }
    ]
  };

  instructorDetails = {
    name: 'أ/ أشرف البدوي',
    position: 'مدرب قيادي في تطوير القيادات منذ أكثر من 20 عامًا',
    image: '../../../../assets/img/f4cf882a326d8e110143fce4fbeff9feea6d47d0.png',
    description: 'خبير التنمية البشرية المعتمد وعضو في المجلس العربي لإدارة التدريب، وأحد مؤسسي معهد المهارات القيادية للتدريب والتطوير، ومستشار التنمية البشرية.',
    qualifications: [
      'بكالوريوس الآداب - قسم علم النفس - جامعة القاهرة عام 1999',
      'دبلوم الدراسات العليا في إدارة الأعمال - جامعة القاهرة عام 2002',
      'دبلوم التنمية البشرية - الجامعة الأمريكية بالقاهرة عام 2004',
      'مدرب معتمد من جامعة عين شمس - برنامج التنمية القيادية وإدارة وتنمية الموارد البشرية عام 2015'
    ]
  };

 courseFeatures = [
    { 
      number: '1', 
      title: 'معلم مقبل على الاختبار', 
      description: 'كل معلم ومهتم بالنجاح في اختبار الرخصة المهنية بشقيه التربوي والتخصصي ويرغب في تحصيل جميع المفاهيم المتقدمة من الأساس إلى الاتقان.', 
      bgColor: '#0D8ABC' 
    },
    { 
      number: '2', 
      title: 'معلم على رأس العمل', 
      description: 'إذا كنت ترغب في فهم أعمق، من موقعك يمكنك من الممارسات المهنية الفعالة التطبيقية والاستعداد الجيد للاختبار دون الجهد والملل.', 
      bgColor: '#E67E22' 
    },
    { 
      number: '3', 
      title: 'حديث التخرج', 
      description: 'إذا كنت حديثًا جدًا من حديثي الكليات التربوية، فهذه الدورة منصة انطلاقتك الأولى لتجاوز أهم اختبار في مسيرتك الوظيفية.', 
      bgColor: '#27AE60' 
    }
  ];

  expandedSection: number = 0;
  expandedContentSection: number = -1;

  joinCourse() {
    console.log('انضم للدورة');
  }

  watchVideos() {
    console.log('مشاهدة الفيديوهات');
  }

  playVideo() {
    console.log('تشغيل الفيديو');
  }

  toggleSection(index: number) {
    this.expandedSection = this.expandedSection === index ? -1 : index;
  }

  toggleContentSection(index: number) {
    this.expandedContentSection = this.expandedContentSection === index ? -1 : index;
  }
}