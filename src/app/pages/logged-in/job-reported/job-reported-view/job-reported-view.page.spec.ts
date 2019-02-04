import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { JobReportedViewPage } from './job-reported-view.page';

describe('JobReportedViewPage', () => {
  let component: JobReportedViewPage;
  let fixture: ComponentFixture<JobReportedViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ JobReportedViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JobReportedViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
