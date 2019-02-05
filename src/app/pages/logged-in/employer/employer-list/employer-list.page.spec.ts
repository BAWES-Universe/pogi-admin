import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployerListPage } from './employer-list.page';

describe('EmployerListPage', () => {
  let component: EmployerListPage;
  let fixture: ComponentFixture<EmployerListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EmployerListPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EmployerListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
