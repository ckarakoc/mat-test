import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddressFormTestComponent } from './address-form-test.component';

describe('AddressFormTestComponent', () => {
  let component: AddressFormTestComponent;
  let fixture: ComponentFixture<AddressFormTestComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AddressFormTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });
});
