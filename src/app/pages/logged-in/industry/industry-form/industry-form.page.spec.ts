import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IndustryFormPage } from './industry-form.page';

describe('IndustryFormPage', () => {
  let component: IndustryFormPage;
  let fixture: ComponentFixture<IndustryFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IndustryFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IndustryFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
