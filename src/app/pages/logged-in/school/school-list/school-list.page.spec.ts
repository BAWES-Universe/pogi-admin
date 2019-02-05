import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SchoolListPage } from './school-list.page';

describe('SchoolListPage', () => {
  let component: SchoolListPage;
  let fixture: ComponentFixture<SchoolListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SchoolListPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SchoolListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
