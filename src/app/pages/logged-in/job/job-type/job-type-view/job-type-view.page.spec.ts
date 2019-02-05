import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { JobTypeViewPage } from './job-type-view.page';

describe('JobTypeViewPage', () => {
  let component: JobTypeViewPage;
  let fixture: ComponentFixture<JobTypeViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ JobTypeViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JobTypeViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
