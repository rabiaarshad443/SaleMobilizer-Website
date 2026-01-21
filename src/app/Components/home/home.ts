import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';


@Component({
  selector: 'app-home',
  imports: [],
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
}
