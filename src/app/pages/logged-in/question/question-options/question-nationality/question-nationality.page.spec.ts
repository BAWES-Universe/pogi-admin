import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionNationalityPage } from './question-nationality.page';

describe('QuestionNationalityPage', () => {
  let component: QuestionNationalityPage;
  let fixture: ComponentFixture<QuestionNationalityPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ QuestionNationalityPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QuestionNationalityPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
