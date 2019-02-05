import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConclusionFormPage } from './conclusion-form.page';

describe('ConclusionFormPage', () => {
  let component: ConclusionFormPage;
  let fixture: ComponentFixture<ConclusionFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConclusionFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConclusionFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
