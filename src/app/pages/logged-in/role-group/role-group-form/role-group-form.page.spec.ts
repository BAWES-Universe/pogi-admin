import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleGroupFormPage } from './role-group-form.page';

describe('RoleGroupFormPage', () => {
  let component: RoleGroupFormPage;
  let fixture: ComponentFixture<RoleGroupFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RoleGroupFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RoleGroupFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
