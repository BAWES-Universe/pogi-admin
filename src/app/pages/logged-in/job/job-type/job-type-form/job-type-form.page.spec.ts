import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { JobTypeFormPage } from './job-type-form.page';

describe('JobTypeFormPage', () => {
  let component: JobTypeFormPage;
  let fixture: ComponentFixture<JobTypeFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ JobTypeFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JobTypeFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
