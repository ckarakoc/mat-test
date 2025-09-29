import { Component } from '@angular/core';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { Stepper } from '../stepper/stepper';
import { CdkStep } from '@angular/cdk/stepper';

@Component({
  selector: 'app-mat-test',
  imports: [
    MatSlideToggle,
    MatButton,
    RouterLink,
    Stepper,
    CdkStep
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

      <button matButton="elevated" routerLink="/custom-form-field">Custom Form Field</button>
    </div>

    <div class="stepper">

      <span>Stepper:</span>

      <app-stepper>
        <cdk-step><p>This is any content of "Step 1"</p></cdk-step>
        <cdk-step><p>This is any content of "Step 2"</p></cdk-step>
      </app-stepper>

      <app-stepper linear>
        <cdk-step editable="false" [completed]="completed">
          <input type="text" name="a" value="Cannot proceed to next step"/>
          <button (click)="completeStep()">Complete step</button>
        </cdk-step>
        <cdk-step editable="false">
          <input type="text" name="b" value="b"/>
        </cdk-step>
      </app-stepper>

    </div>
  `,
  styles: ``
})
export class MatTest {
  completed = false;

  completeStep(): void {
    this.completed = true;
  }
}
