import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { JobTrackPage } from './job-track.page';

describe('JobTrackPage', () => {
  let component: JobTrackPage;
  let fixture: ComponentFixture<JobTrackPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ JobTrackPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JobTrackPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
