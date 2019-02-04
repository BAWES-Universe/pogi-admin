import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleGroupViewPage } from './role-group-view.page';

describe('RoleGroupViewPage', () => {
  let component: RoleGroupViewPage;
  let fixture: ComponentFixture<RoleGroupViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RoleGroupViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RoleGroupViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
