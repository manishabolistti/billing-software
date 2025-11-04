import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-reuse-card',
  imports: [CardModule,CommonModule],
  templateUrl: './reuse-card.html',
  styleUrl: './reuse-card.scss'
})
export class ReuseCard {
  @Input() cardTitle: string = '';
  @Input() stats: { title: string; value: string | number; icon?: string; color?: string }[] = [];

}
