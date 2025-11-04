import { Component, ViewChild } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { Button, ButtonModule } from 'primeng/button';
import { Drawer, DrawerModule } from 'primeng/drawer';
import { Ripple } from 'primeng/ripple';
import { StyleClass } from 'primeng/styleclass';
import { Observable } from 'rxjs';
import { Auth } from '../services/auth';
import { CommonModule } from '@angular/common';
import { MessageService } from 'primeng/api';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [DrawerModule, ButtonModule, Ripple, AvatarModule, StyleClass,CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {
  @ViewChild('drawerRef') drawerRef!: Drawer;
  currentUser$: Observable<any>;

  constructor(public auth: Auth, private messageService: MessageService,private router: Router) {
    this.currentUser$ = this.auth.currentUser$;
  }

  profileImage(user: any) {
    if (!user) return 'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png';
    const path = user.profilePicPath || user.avatar || user.photoUrl;
    return path ? `${this.auth.baseUrl}${path}` : 'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png';
  }

  closeCallback(e: Event): void {
    this.drawerRef.close(e);
  }
  
  onLogout(): void {
    // clear stored auth state
    this.auth.logout();

    // optional toast feedback
    this.messageService.add({
      severity: 'success',
      summary: 'Logged out',
      detail: 'You have been logged out',
      life: 3000
    });

    // close the drawer if open
    this.visible = false;
    try { this.drawerRef?.close(new Event('click')); } catch {}

    // navigate to login page
    this.router.navigate(['/login']);
  }

    visible: boolean = true;
}
