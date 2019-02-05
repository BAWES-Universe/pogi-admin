import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BenefitSuggestionListPage } from './benefit-suggestion-list.page';

describe('BenefitSuggestionListPage', () => {
  let component: BenefitSuggestionListPage;
  let fixture: ComponentFixture<BenefitSuggestionListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BenefitSuggestionListPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BenefitSuggestionListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
