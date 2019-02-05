import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MajorPage } from './major.page';

describe('MajorPage', () => {
  let component: MajorPage;
  let fixture: ComponentFixture<MajorPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MajorPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MajorPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
