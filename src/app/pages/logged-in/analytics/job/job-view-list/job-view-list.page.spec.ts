import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {JobViewListPage} from './job-view-list.page';

describe('JobViewListPage', () => {
  let component: JobViewListPage;
  let fixture: ComponentFixture<JobViewListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [JobViewListPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(JobViewListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
