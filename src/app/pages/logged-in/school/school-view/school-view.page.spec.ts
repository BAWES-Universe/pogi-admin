import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SchoolViewPage } from './school-view.page';

describe('SchoolViewPage', () => {
  let component: SchoolViewPage;
  let fixture: ComponentFixture<SchoolViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SchoolViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SchoolViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
