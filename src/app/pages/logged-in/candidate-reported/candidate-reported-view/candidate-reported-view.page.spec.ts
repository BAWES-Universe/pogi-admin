import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CandidateReportedViewPage } from './candidate-reported-view.page';

describe('CandidateReportedViewPage', () => {
  let component: CandidateReportedViewPage;
  let fixture: ComponentFixture<CandidateReportedViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CandidateReportedViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CandidateReportedViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
