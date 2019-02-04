import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BenefitSuggestionViewPage } from './benefit-suggestion-view.page';

describe('BenefitSuggestionViewPage', () => {
  let component: BenefitSuggestionViewPage;
  let fixture: ComponentFixture<BenefitSuggestionViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BenefitSuggestionViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BenefitSuggestionViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
