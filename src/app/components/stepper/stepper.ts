import { Component } from '@angular/core';
import { CdkStepper, CdkStepperNext, CdkStepperPrevious } from '@angular/cdk/stepper';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-stepper',
  imports: [
    NgTemplateOutlet,
    CdkStepperPrevious,
    CdkStepperNext
  ],
  template: `
    <section class="container">
      <header><h2>Step {{ selectedIndex + 1 }}/{{ steps.length }}</h2></header>

      <div [style.display]="selected ? 'block' : 'none'">
        <!-- Content from the CdkStep is projected here -->
        <ng-container [ngTemplateOutlet]="selected?.content"></ng-container>
      </div>

      <footer class="step-navigation-bar">
        <button class="nav-button" cdkStepperPrevious>&larr;</button>
        @for (step of steps; track step; let i = $index) {
          <button class="step" [class.active]="selectedIndex === i" (click)="onClick(i)">
            Step {{ i + 1 }}
          </button>
        }
        <button class="nav-button" cdkStepperNext>&rarr;</button>
      </footer>
    </section>

  `,
  styles: `
    .container {
      border: 1px solid black;
      padding: 10px;
      margin: 10px;
    }

    .step-navigation-bar {
      display: flex;
      justify-content: flex-start;
      margin-top: 10px;
    }

    .active {
      color: blue;
    }

    .step {
      background: transparent;
      border: 0;
      margin: 0 10px;
      padding: 10px;
      color: black;
    }

    .step.active {
      color: blue;
      border-bottom: 1px solid blue;
    }

    .nav-button {
      background: transparent;
      border: 0;
    }
  `,
  providers: [{ provide: CdkStepper, useExisting: Stepper }]
})
export class Stepper extends CdkStepper {
  onClick(index: number): void {
    this.selectedIndex = index;
  }
}
