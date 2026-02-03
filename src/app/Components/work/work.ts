import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Step {
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-work',
  imports: [CommonModule],
  templateUrl: './work.html',
  styleUrls: ['./work.css']
})
export class WorkComponent {

  steps: Step[] = [
    { title: 'Logging', description: 'Securely log in to your account to access all your sales and inventory data.', image: 'images/image (0).png' },
    { title: 'View', description: 'Check your dashboard to view sales, items, and performance insights at a glance.', image: 'images/image (1).png' },
    { title: 'Sales', description: 'Track your daily, weekly, and monthly sales to monitor your revenue growth.', image: 'images/image (2).png'},
    { title: 'Description', description: 'Add detailed descriptions for each product to keep your inventory organized and clear.', image: 'images/image (3).png' },
    { title: 'Sales & Suppliers', description: 'Manage your suppliers and link them to your sales to track purchases and stock efficiently.', image: 'images/image (4).png' },
    { title: 'Items & Categories', description: 'Organize your products into categories for easier management and quick lookup.', image: 'images/image (5).png' },
    { title: 'Tax & Totals', description: 'Calculate total amounts including taxes and generate accurate invoices automatically.', image: 'images/image (6).png' }
  ];

  modalVisible: boolean = false;
  selectedImage: string | null = null;

  openModal(image: string): void {
    this.selectedImage = image;
    this.modalVisible = true;
  }

  closeModal(): void {
    this.modalVisible = false;
  }

  activeIndex: number | null = null;

  faqs = [
    { question: 'Is Sale Mobilizer easy to use?', answer: 'Yes! It has a user-friendly interface designed for all skill levels.' },
    { question: 'Can I track remote sales teams?', answer: 'Absolutely, you can monitor performance from anywhere in real-time.' },
    { question: 'Is my data secure?', answer: 'Your data is protected with enterprise-level security and access control.' },
    { question: 'Do you provide support & training?', answer: 'Yes, we offer 24/7 support and onboarding guidance for all users.' }
  ];

  toggle(index: number) {
    this.activeIndex = this.activeIndex === index ? null : index;
  }
}
