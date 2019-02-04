import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionConclusionPage } from './question-conclusion.page';

describe('QuestionConclusionPage', () => {
  let component: QuestionConclusionPage;
  let fixture: ComponentFixture<QuestionConclusionPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ QuestionConclusionPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QuestionConclusionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
