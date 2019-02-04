import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AccessRequestViewPage } from './access-request-view.page';

describe('AccessRequestViewPage', () => {
  let component: AccessRequestViewPage;
  let fixture: ComponentFixture<AccessRequestViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AccessRequestViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AccessRequestViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
