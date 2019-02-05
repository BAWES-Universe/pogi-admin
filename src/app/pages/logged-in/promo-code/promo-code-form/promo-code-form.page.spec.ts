import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PromoCodeFormPage } from './promo-code-form.page';

describe('PromoCodeFormPage', () => {
  let component: PromoCodeFormPage;
  let fixture: ComponentFixture<PromoCodeFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PromoCodeFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PromoCodeFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
