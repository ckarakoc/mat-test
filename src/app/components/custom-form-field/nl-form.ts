import { Component, viewChild } from '@angular/core';
import { MatFormField, MatLabel, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';

@Component({
  selector: 'nl-form',
  template: `
    <form class="nl-form">
      <mat-form-field>
        <mat-label>Favorite food</mat-label>
        <input matInput placeholder="Ex. Pizza" value="Sushi">
      </mat-form-field>

      <br>

      <mat-form-field>
        <mat-label>Leave a comment</mat-label>
        <textarea matInput placeholder="Ex. It makes me feel..."></textarea>
      </mat-form-field>

      <br>

      <mat-form-field>
        <mat-label>Tel. Number</mat-label>

        <span matPrefix [class.hidden]="telInput.focused">&nbsp;+31&nbsp;</span>
        <span matTextPrefix [class.hidden]="!telInput.focused">&nbsp;+31&nbsp;</span>

        <input type="tel" matInput placeholder="6 12345678" #telInput="matInput">
        <mat-icon matSuffix>mode_edit</mat-icon>
      </mat-form-field>

      {{ telInput.focused ? 'Focused' : 'Not focused' }}
    </form>
  `,
  styles: `
    .nl-form {
      min-width: 150px;
      max-width: 500px;
      width: 100%;
      padding: 10px;
    }

    mat-form-field textarea {
      resize: both;
      overflow: auto;
    }

    span[matPrefix],
    span[matTextPrefix] {
      user-select: none;
    }

    .hidden {
      opacity: 0;
      pointer-events: none;
      position: absolute;
    }
  `,
  imports: [
    MatFormField,
    MatLabel,
    MatIcon,
    MatInput,
    MatPrefix,
    MatSuffix
  ]
})
export class NlForm {
  telInput = viewChild<MatInput>('telInput');

}
