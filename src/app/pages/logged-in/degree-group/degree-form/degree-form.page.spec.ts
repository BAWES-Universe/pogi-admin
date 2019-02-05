import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DegreeFormPage } from './degree-form.page';

describe('DegreeFormPage', () => {
  let component: DegreeFormPage;
  let fixture: ComponentFixture<DegreeFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DegreeFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DegreeFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
