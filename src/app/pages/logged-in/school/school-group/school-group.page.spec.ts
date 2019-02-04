import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SchoolGroupPage } from './school-group.page';

describe('SchoolGroupPage', () => {
  let component: SchoolGroupPage;
  let fixture: ComponentFixture<SchoolGroupPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SchoolGroupPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SchoolGroupPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
