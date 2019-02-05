import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DegreeGroupFormPage } from './degree-group-form.page';

describe('DegreeGroupFormPage', () => {
  let component: DegreeGroupFormPage;
  let fixture: ComponentFixture<DegreeGroupFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DegreeGroupFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DegreeGroupFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
