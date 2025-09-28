import { Component } from '@angular/core';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-mat-test',
  imports: [
    MatSlideToggle,
    MatButton,
    RouterLink
  ],
  template: `
    <mat-slide-toggle>Toggle me!</mat-slide-toggle>

    <div class="button-container">
      <button matButton="elevated" routerLink="/address-form">Address Form</button>

      <button matButton="elevated" routerLink="/dashboard">Dashboard</button>

      <button matButton="elevated" routerLink="/drag-drop">Drag & Drop</button>

      <button matButton="elevated" routerLink="/navigation">Navigation</button>

      <button matButton="elevated" routerLink="/table">Table</button>

      <button matButton="elevated" routerLink="/tree">Tree</button>
    </div>
  `,
  styles: ``
})
export class MatTest {

}
