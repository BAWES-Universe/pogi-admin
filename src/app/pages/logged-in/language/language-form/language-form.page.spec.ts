import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LanguageFormPage } from './language-form.page';

describe('LanguageFormPage', () => {
  let component: LanguageFormPage;
  let fixture: ComponentFixture<LanguageFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LanguageFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LanguageFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
