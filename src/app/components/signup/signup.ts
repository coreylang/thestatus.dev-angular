import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'ts-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class Signup {
  successMessage = '';

  onSubmit(form: NgForm) {
    if (form.valid) {
      // Fake "login" success
      this.successMessage = '✅ Signup successful! Welcome to The Status.';
      form.reset();
    }
  }
}
