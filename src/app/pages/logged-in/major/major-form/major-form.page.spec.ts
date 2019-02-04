import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MajorFormPage } from './major-form.page';

describe('MajorFormPage', () => {
  let component: MajorFormPage;
  let fixture: ComponentFixture<MajorFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MajorFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MajorFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
