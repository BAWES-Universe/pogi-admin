import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleFormPage } from './role-form.page';

describe('RoleFormPage', () => {
  let component: RoleFormPage;
  let fixture: ComponentFixture<RoleFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RoleFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RoleFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
