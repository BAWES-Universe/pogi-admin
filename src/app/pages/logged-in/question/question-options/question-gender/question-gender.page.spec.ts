import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionGenderPage } from './question-gender.page';

describe('QuestionGenderPage', () => {
  let component: QuestionGenderPage;
  let fixture: ComponentFixture<QuestionGenderPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ QuestionGenderPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QuestionGenderPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
