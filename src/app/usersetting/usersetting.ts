import { Component } from '@angular/core';
import { FormField } from '../shared/models/form-field';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Auth } from '../services/auth';
import { DynamicFormComponent } from '../dynamic-form-component/dynamic-form-component';
import { Observable, take } from 'rxjs';
import { ImageModule } from 'primeng/image';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-usersetting',
  imports: [DynamicFormComponent, ImageModule, CardModule, ButtonModule, CommonModule],
  templateUrl: './usersetting.html',
  styleUrl: './usersetting.scss'
})
export class Usersetting {

  isEditProfile: boolean = false;
  currentUser$: Observable<any>;

  updateFields: FormField[] = [
      { name: 'newUsername', label: 'New Username', type: 'text', placeholder: 'New Username', required: false },
      { name: 'oldPassword', label: 'Old Password', type: 'password', placeholder: 'Old Password', required: false },
      { name: 'newPassword', label: 'New Password', type: 'password', placeholder: 'New Password', required: false },
      { name: 'profilePic', label: 'New Profile Picture', type: 'file', required: false }
    ];

  constructor( private messageService: MessageService, private authService: Auth) {
    this.currentUser$ = this.authService.currentUser$;
        }

  onUpdateSubmit(payload: Record<string, any>) {
    const user = this.authService.getCurrentUser()?.user;
    if (!user) {
      this.editProfile();
      this.messageService.add({
        severity: 'error',
        summary: 'Update Failed',
        detail: 'User not logged in',
        life: 4000,
      });
      return;
    }

    const formData = new FormData();
    formData.append('userId', user.id);
    if (payload['newUsername']) formData.append('newUsername', payload['newUsername']);
    if (payload['oldPassword']) formData.append('oldPassword', payload['oldPassword']);
    if (payload['newPassword']) formData.append('newPassword', payload['newPassword']);
    if (payload['profilePic'] instanceof File) formData.append('profilePic', payload['profilePic']);

    this.authService.updateUser(
      user.id,
      payload['newUsername'],
      payload['oldPassword'],
      payload['newPassword'],
      payload['profilePic']
    ).pipe(take(1)).subscribe({
      next: (res) => {
        this.editProfile();
        this.messageService.add({
          severity: 'success',
          summary: 'Update Success',
          detail: 'User updated successfully',
          life: 3000,
        });
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Update Failed',
          detail: err?.error || 'Unable to update user',
          life: 4000,
        });
      }
    });
  }

  editProfile() {
    console.log("Edit Profile clicked");
    return this.isEditProfile = !this.isEditProfile;
  }

  profileImage(user: any) {
    if (!user) return 'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png';
    const path = user.profilePicPath || user.avatar || user.photoUrl;
    return path ? `${this.authService.baseUrl}${path}` : 'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png';
  }

}
