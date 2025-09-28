import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DragDropTestComponent } from './drag-drop-test.component';

describe('DragDropTestComponent', () => {
  let component: DragDropTestComponent;
  let fixture: ComponentFixture<DragDropTestComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DragDropTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });
});
