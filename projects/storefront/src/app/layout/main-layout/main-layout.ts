import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MainLayoutHeader } from './main-layout-header/main-layout-header';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, MainLayoutHeader],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {}
