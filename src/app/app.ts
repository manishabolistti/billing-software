import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { SplitterModule } from 'primeng/splitter';
import { Auth } from './services/auth';
import { CommonModule } from '@angular/common';
import { Sidebar } from './sidebar/sidebar';
import { Toast } from 'primeng/toast';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, SplitterModule, DialogModule,CommonModule, Sidebar, Toast],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  constructor(public auth: Auth) {}
  protected readonly title = signal('image-to-3d-demo');

  get currentUser$() {
    return this.auth.currentUser$;
  }
  
}
