import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionChoicePage } from './question-choice.page';

describe('QuestionChoicePage', () => {
  let component: QuestionChoicePage;
  let fixture: ComponentFixture<QuestionChoicePage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ QuestionChoicePage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QuestionChoicePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
