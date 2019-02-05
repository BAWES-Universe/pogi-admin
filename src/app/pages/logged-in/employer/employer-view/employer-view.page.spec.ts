import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployerViewPage } from './employer-view.page';

describe('EmployerViewPage', () => {
  let component: EmployerViewPage;
  let fixture: ComponentFixture<EmployerViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EmployerViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EmployerViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
