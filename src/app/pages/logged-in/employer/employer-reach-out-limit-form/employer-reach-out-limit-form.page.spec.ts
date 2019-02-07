import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployerReachOutLimitFormPage } from './employer-reach-out-limit-form.page';

describe('EmployerReachOutLimitFormPage', () => {
  let component: EmployerReachOutLimitFormPage;
  let fixture: ComponentFixture<EmployerReachOutLimitFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EmployerReachOutLimitFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EmployerReachOutLimitFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
