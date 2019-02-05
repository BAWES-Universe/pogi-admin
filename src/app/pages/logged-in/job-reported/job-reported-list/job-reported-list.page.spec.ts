import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { JobReportedListPage } from './job-reported-list.page';

describe('JobReportedListPage', () => {
  let component: JobReportedListPage;
  let fixture: ComponentFixture<JobReportedListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ JobReportedListPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JobReportedListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
