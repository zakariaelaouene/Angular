import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `<nav style="display: flex; justify-content: center; gap: 1rem">
      <a routerLink="/home" class="text-primary">Home</a>
      <a routerLink="/about" class="text-primary">About</a>
      <a routerLink="/contact" class="text-primary">Contact</a>
    </nav>
    <router-outlet></router-outlet>`,
})
export class AppComponent {
  title = 'hello world';
  updateTitle() {
    this.title = 'hello Angular';
  }
}
