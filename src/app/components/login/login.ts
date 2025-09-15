import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'ts-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  successMessage = '';

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.successMessage = '✅ Successfully logged in!';
      form.reset();
    }
  }
}
