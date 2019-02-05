import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CandidateViewPage } from './candidate-view.page';

describe('CandidateViewPage', () => {
  let component: CandidateViewPage;
  let fixture: ComponentFixture<CandidateViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CandidateViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CandidateViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
