import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentViewPage } from './payment-view.page';

describe('PaymentViewPage', () => {
  let component: PaymentViewPage;
  let fixture: ComponentFixture<PaymentViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaymentViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
