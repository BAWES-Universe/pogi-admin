import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleGroupListPage } from './role-group-list.page';

describe('RoleGroupListPage', () => {
  let component: RoleGroupListPage;
  let fixture: ComponentFixture<RoleGroupListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RoleGroupListPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RoleGroupListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
