import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionTagPage } from './question-tag.page';

describe('QuestionTagPage', () => {
  let component: QuestionTagPage;
  let fixture: ComponentFixture<QuestionTagPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ QuestionTagPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QuestionTagPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
