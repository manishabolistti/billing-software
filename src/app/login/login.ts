import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';
import { Auth } from '../services/auth';
import { take } from 'rxjs';
import { DividerModule } from 'primeng/divider';
import { Avatar } from 'primeng/avatar';
import { CommonModule } from '@angular/common';
import { FileUpload, UploadEvent } from 'primeng/fileupload';
import { FormField } from '../shared/models/form-field';
import { DynamicFormComponent } from '../dynamic-form-component/dynamic-form-component';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,
    InputTextModule,
    ButtonModule,
    ToastModule,
    MessageModule,
    DividerModule,
    Avatar,
    CommonModule,
    FileUpload,
    DynamicFormComponent
    ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
    isLogin = false;
    loginFields: FormField[] = [
    { name: 'username', label: 'User name', type: 'text',placeholder:'User Name', required: true },
    { name: 'password', label: 'Password', type: 'password',placeholder:'Password', required: true }
  ];

    signupFields: FormField[] = [
    { name: 'username', label: 'User name', type: 'text',placeholder:'User Name', required: true },
    { name: 'password', label: 'Password', type: 'text',placeholder:'Password', required: true },
    { name: 'profilePic', label: 'Profile Picture', type: 'file', required: false }
  ];
  

    

    constructor(private router: Router, private messageService: MessageService, private authService: Auth) {
    }

    onLoginSubmit(formData: FormData) {
      console.log(formData);
      this.authService
        .login(formData)
        .pipe(take(1))
        .subscribe({
          next: (res) => {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Logged in',
              life: 3000,
            });
            this.router.navigate(['/home']);
          },
          error: (err) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Login Failed',
              detail: err?.error?.message || 'Unable to login',
              life: 4000,
            });
          },
        });
    }

    onSignupSubmit(payload: FormData | Record<string, any>) {
    this.authService.register(payload).subscribe({
      next: (res) => {
            this.messageService.add({
              severity: 'success',
              summary: 'Signup Success',
              detail: 'Signed up successfully',
              life: 3000,
            });
          },
          error: (err) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Signup Failed',
              detail: err?.error?.message || 'Unable to signup',
              life: 4000,
            });
          },
    });
  }

    getLogin(){
        this.isLogin = !this.isLogin;
        console.log(this.isLogin);
    }
}
