import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { Features } from '../../components/features/features';
import { Services } from '../../components/services/services';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Hero, Features, Services],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}
