import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionRulePage } from './question-rule.page';

describe('QuestionRulePage', () => {
  let component: QuestionRulePage;
  let fixture: ComponentFixture<QuestionRulePage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ QuestionRulePage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QuestionRulePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
