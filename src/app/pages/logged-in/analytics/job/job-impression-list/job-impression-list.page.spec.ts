import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {JobImpressionListPage} from './job-impression-list.page';

describe('JobImpressionsPage', () => {
  let component: JobImpressionListPage;
  let fixture: ComponentFixture<JobImpressionListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [JobImpressionListPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JobImpressionListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
