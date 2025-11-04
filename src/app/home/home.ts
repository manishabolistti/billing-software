import { Component } from '@angular/core';
import { ReuseCard } from '../reuse-card/reuse-card';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-home',
  imports: [ReuseCard, Sidebar],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}
