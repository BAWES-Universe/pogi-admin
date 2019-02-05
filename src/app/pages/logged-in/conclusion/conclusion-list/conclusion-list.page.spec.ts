import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConclusionListPage } from './conclusion-list.page';

describe('ConclusionListPage', () => {
  let component: ConclusionListPage;
  let fixture: ComponentFixture<ConclusionListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConclusionListPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConclusionListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
