import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { JobViewPage } from './job-view.page';

describe('JobViewPage', () => {
  let component: JobViewPage;
  let fixture: ComponentFixture<JobViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ JobViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JobViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
