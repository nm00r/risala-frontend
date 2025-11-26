import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
interface Testimonial {
  id: number;
  name: string;
  title: string;
  content: string;
  image: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss'
})
export class TestimonialsComponent {
  testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'اسم المتدرب',
      title: 'المتدرب الأول',
      content: 'صباح الخير، شكراً إلى ربي بس أنا أبشر كانت الدورة القادمة الحمد لله. شكراً لسانيد أشرف كانت الأسئلة بطريقة الفلاش بالمصادفة و أشوفها الفيسي جعلها الله في ميزان حسناتكم.',
      image: 'assets/img/7072f60a0c8940cbc6a838e32e95e468283c04fb.png'
    },
    {
      id: 2,
      name: 'متدرب آخر',
      title: 'المتدرب الثاني',
      content: 'تجربة رائعة جداً، استفدت كثيراً من الدورة والمحتوى كان منظم وواضح. شكراً لكل القائمين على هذا العمل الرائع.',
      image: 'assets/img/7072f60a0c8940cbc6a838e32e95e468283c04fb.png'
    },
    {
      id: 3,
      name: 'متدرب ثالث',
      title: 'المتدرب الثالث',
      content: 'الدورة كانت مفيدة جداً وساعدتني في تطوير مهاراتي. المدربين كانوا متعاونين والشرح واضح ومفصل.',
      image: 'assets/img/7072f60a0c8940cbc6a838e32e95e468283c04fb.png'
    }
  ];

  currentIndex: number = 0;
  currentTestimonial: Testimonial = this.testimonials[0];

  ngOnInit(): void {
    // this.startAutoSlide();
  }

  goToSlide(index: number): void {
    this.currentIndex = index;
    this.currentTestimonial = this.testimonials[index];
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.testimonials.length;
    this.currentTestimonial = this.testimonials[this.currentIndex];
  }

  startAutoSlide(): void {
    setInterval(() => {
      this.nextSlide();
    }, 5000);
  }
}