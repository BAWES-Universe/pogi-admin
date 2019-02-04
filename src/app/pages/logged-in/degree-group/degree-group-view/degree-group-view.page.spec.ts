import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DegreeGroupViewPage } from './degree-group-view.page';

describe('DegreeGroupViewPage', () => {
  let component: DegreeGroupViewPage;
  let fixture: ComponentFixture<DegreeGroupViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DegreeGroupViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DegreeGroupViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
