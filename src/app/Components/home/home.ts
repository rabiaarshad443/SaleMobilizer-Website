import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  isVideoPlaying = false;
  videoUrl!: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {}

  playVideo(): void {
    this.isVideoPlaying = true;
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&enablejsapi=1&rel=0'
    );
  }

  modalActive: boolean = false;
  modalImageSrc: string = '';
  currentIndex: number = 0;
  
  screenshots: string[] = [
    'images/product1.png',
    'images/product2.png',
    'images/product4.png',
    'images/meb.webp'
  ];

  openModal(imageSrc: string): void {
    this.modalActive = true;
    this.modalImageSrc = imageSrc;
    this.currentIndex = this.screenshots.indexOf(imageSrc);
    document.body.style.overflow = 'hidden';
  }

  closeModal(): void {
    this.modalActive = false;
    this.modalImageSrc = '';
    document.body.style.overflow = 'auto';
  }

  previousImage(event: Event): void {
    event.stopPropagation();
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.modalImageSrc = this.screenshots[this.currentIndex];
    }
  }

  nextImage(event: Event): void {
    event.stopPropagation();
    if (this.currentIndex < this.screenshots.length - 1) {
      this.currentIndex++;
      this.modalImageSrc = this.screenshots[this.currentIndex];
    }
  }

  previousGallery(): void {
    const gallery = document.querySelector('.screenshots-gallery') as HTMLElement;
    if (gallery) {
      gallery.scrollBy({ left: -300, behavior: 'smooth' });
    }
  }

  nextGallery(): void {
    const gallery = document.querySelector('.screenshots-gallery') as HTMLElement;
    if (gallery) {
      gallery.scrollBy({ left: 300, behavior: 'smooth' });
    }
  }

  testimonialIndex: number = 0;

  testimonials = [
    {
      text: 'Thanks to the sales mobilizer, our route sellers feel more comfortable when working and achieving their sales goals.',
      name: 'Max Duran',
      company: 'Easynet',
      img: 'images/maxduran.png'
    },
    {
      text: 'The platform helped our team optimize workflow and increase productivity.',
      name: 'Sarah Johnson',
      company: 'Tech Solutions',
      img: 'images/sara.png'
    },
    {
      text: 'Sales tracking and reporting became extremely easy and reliable.',
      name: 'John Carter',
      company: 'Retail Hub',
      img: 'images/john.png'
    }
  ];

  nextTestimonial(): void {
    if (this.testimonialIndex < this.testimonials.length - 2) {
      this.testimonialIndex++;
    }
  }

  prevTestimonial(): void {
    if (this.testimonialIndex > 0) {
      this.testimonialIndex--;
    }
  }

   officeAddress = 'Cloud Emporium, Executive block, Gulberg Greens, 45000, Islamabad, Pakistan';
  officeImage = 'images/officebuilding.png';

  bookMeeting(): void {
    window.open(
      'https://calendly.com/tahir-aslam-techcolleagues/meeting-with-tahir-aslam-founder-tech-colleagues',
      '_blank'
    );
  }

}
