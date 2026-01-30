import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent {
  showBookingModal = false;
  currentStep: 'time' | 'info' = 'time';
  
  // Selected booking details
  selectedDate: Date | null = null;
  selectedTime: string = '';
  selectedTimeZone: string = 'UTC -08:00 Pacific Time';
  
  // User info
  bookingInfo = {
    firstName: '',
    lastName: '',
    email: '',
    agreeComms: false
  };

  formFields = [
    { id: 'fname', label: 'First Name*', type: 'text', placeholder: 'Enter your first name' },
    { id: 'lname', label: 'Last Name*', type: 'text', placeholder: 'Enter your last name' },
    { id: 'email', label: 'Email*', type: 'email', placeholder: 'Enter your work email address' },
    { id: 'country', label: 'Country*', type: 'text', placeholder: 'Enter your country' }
  ];

  interestOptions = [
    { value: '', text: 'Please Select', disabled: true, selected: true },
    { value: 'web-dev', text: 'Web Development' },
    { value: 'project', text: 'Discussing a Future Project' },
    { value: 'partnership', text: 'Partnership Opportunities' },
    { value: 'other', text: 'Others' }
  ];


  // Calendar data
  currentMonth = new Date(2025, 10); // November 2025
  availableTimes = [
    '1:15 am', '1:30 am', '1:45 am', '2:00 am', '2:15 am',
    '2:30 am', '2:45 am', '3:00 am', '3:15 am'
  ];

  timeZones = [
    'UTC -08:00 Pacific Time',
    'UTC -05:00 Eastern Time',
    'UTC +00:00 GMT',
    'UTC +05:00 Pakistan Time'
  ];

  get calendarDays() {
    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const days = [];
    const startPadding = firstDay.getDay();
    
    // Add empty cells for padding
    for (let i = 0; i < startPadding; i++) {
      days.push(null);
    }
    
    // Add actual days
    for (let day = 1; day <= lastDay.getDate(); day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  }

  get monthName() {
    return this.currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' });
  }

  openBookingModal() {
    this.showBookingModal = true;
    this.currentStep = 'time';
  }

  closeBookingModal() {
    this.showBookingModal = false;
    this.currentStep = 'time';
    this.selectedDate = null;
    this.selectedTime = '';
    this.resetBookingInfo();
  }

  selectDate(date: Date | null) {
    if (!date) return;
    this.selectedDate = date;
  }

  selectTime(time: string) {
    this.selectedTime = time;
  }

  isDateAvailable(date: Date | null): boolean {
    if (!date) return false;
    const cutoffDate = new Date(2025, 10, 18); 
    cutoffDate.setHours(0, 0, 0, 0);
    return date >= cutoffDate;
  }

  isDateSelected(date: Date | null): boolean {
    if (!date || !this.selectedDate) return false;
    return date.getDate() === this.selectedDate.getDate() &&
           date.getMonth() === this.selectedDate.getMonth() &&
           date.getFullYear() === this.selectedDate.getFullYear();
  }

  goToNextStep() {
    if (this.selectedDate && this.selectedTime) {
      this.currentStep = 'info';
    } else {
      Swal.fire({
        icon: 'warning',
        title: 'Selection Required',
        text: 'Please select a date and time for your meeting.'
      });
    }
  }

  goBackToTimeSelection() {
    this.currentStep = 'time';
  }

  previousMonth() {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() - 1
    );
  }

  nextMonth() {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() + 1
    );
  }

  confirmBooking() {
    if (!this.bookingInfo.firstName || !this.bookingInfo.lastName || !this.bookingInfo.email) {
      Swal.fire({
        icon: 'error',
        title: 'Required Fields',
        text: 'Please fill in all required fields.'
      });
      return;
    }

    const dateStr = this.selectedDate?.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });

    Swal.fire({
      icon: 'success',
      title: 'Booking Confirmed!',
      html: `Your discovery call has been scheduled for:<br><strong>${dateStr} at ${this.selectedTime}</strong>`,
      confirmButtonText: 'Great!'
    });

    this.closeBookingModal();
  }

  resetBookingInfo() {
    this.bookingInfo = {
      firstName: '',
      lastName: '',
      email: '',
      agreeComms: false
    };
  }

  onSubmit1(event: Event) {
    event.preventDefault();

    const errorDivs = document.querySelectorAll('.error');
    errorDivs.forEach(div => div.textContent = '');

    let isValid = true;

    this.formFields.forEach(field => {
      const input = document.getElementById(field.id) as HTMLInputElement;
      const errorDiv = input.nextElementSibling as HTMLElement;

      if (!input.value.trim()) {
        errorDiv.textContent = 'Please complete this required field.';
        isValid = false;
      }
    });

    const interest = (document.getElementById('userInterest') as HTMLSelectElement);
    const errorInterest = interest.nextElementSibling as HTMLElement;

    if (!interest.value) {
      errorInterest.textContent = 'Please select an option.';
      isValid = false;
    }

    if (!isValid) return;

    this.openBookingModal();
  }
}