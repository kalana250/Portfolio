import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {

  contactForm: FormGroup;
  sending = false;
  success = '';
  error = '';

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  async sendMessage() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.sending = true;
    this.success = '';
    this.error = '';

    const formData = new FormData();
    formData.append("access_key", "f9891601-7300-4ba7-a972-ddfc8507e909");
    formData.append("name", this.contactForm.value.name);
    formData.append("email", this.contactForm.value.email);
    formData.append("message", this.contactForm.value.message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        this.success = "Message Sent Successfully ✅";
        this.contactForm.reset();
      } else {
        this.error = "Failed to send message ❌";
      }

    } catch (error) {
      this.error = "Network error. Try again later ⚠️";
    }

    this.sending = false;
  }
}
