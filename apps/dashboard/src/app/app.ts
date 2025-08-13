import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { Button } from '@angular-ssr-tailwind-storybook/dashboard-components'

@Component({
  imports: [NxWelcome, RouterModule, Button ],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'dashboard';
}
