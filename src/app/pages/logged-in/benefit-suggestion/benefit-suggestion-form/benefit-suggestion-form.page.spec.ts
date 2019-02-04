import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BenefitSuggestionFormPage } from './benefit-suggestion-form.page';

describe('BenefitSuggestionFormPage', () => {
  let component: BenefitSuggestionFormPage;
  let fixture: ComponentFixture<BenefitSuggestionFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BenefitSuggestionFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BenefitSuggestionFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
