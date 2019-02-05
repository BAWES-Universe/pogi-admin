import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SchoolFormPage } from './school-form.page';

describe('SchoolFormPage', () => {
  let component: SchoolFormPage;
  let fixture: ComponentFixture<SchoolFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SchoolFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SchoolFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
