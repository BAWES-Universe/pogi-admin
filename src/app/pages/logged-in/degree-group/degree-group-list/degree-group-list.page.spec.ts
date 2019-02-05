import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DegreeGroupListPage } from './degree-group-list.page';

describe('DegreeGroupListPage', () => {
  let component: DegreeGroupListPage;
  let fixture: ComponentFixture<DegreeGroupListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DegreeGroupListPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DegreeGroupListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
