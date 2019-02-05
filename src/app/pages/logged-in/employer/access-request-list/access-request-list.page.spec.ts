import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AccessRequestListPage } from './access-request-list.page';

describe('AccessRequestListPage', () => {
  let component: AccessRequestListPage;
  let fixture: ComponentFixture<AccessRequestListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AccessRequestListPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AccessRequestListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
