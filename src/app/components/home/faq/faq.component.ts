import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss'
})
export class FaqComponent {
 faqs = [
    { question: 'ما هي الدورات التي تقدمها منصة رسالة؟', answer: 'دورات احترافية في اختبارات الرخصة المهنية، اختبارات القدرات الجامعية والثانوية، واختبارات التحصيلي.', open: false },
    { question: 'ما هي طريقة تقديم الدورات؟', answer: 'جميع الدورات تقدم عن بعد (أونلاين) عبر موقعنا أو تطبيقنا.', open: false },
    { question: 'ما هي أنواع الدورات التي تقدمها منصة رسالة؟', answer: 'دورات مباشرة ودورات مسجلة.', open: false },
    { question: 'هل تقدم الدورات المباشرة بشكل متزامن؟', answer: 'نعم، الدورات المباشرة متزامنة ويمكنك حضورها في وقتها مباشرة عبر المنصة.', open: false },
  ];

  avatars = [
    'assets/img/f4cf882a326d8e110143fce4fbeff9feea6d47d0.png',
      'assets/img/f4cf882a326d8e110143fce4fbeff9feea6d47d0.png',
       'assets/img/f4cf882a326d8e110143fce4fbeff9feea6d47d0.png',
      'assets/img/f4cf882a326d8e110143fce4fbeff9feea6d47d0.png',
  ];

  toggleAccordion(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }

  discoverPlan() {
    console.log('Discover Plan clicked');
  }
}
