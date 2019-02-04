import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConclusionViewPage } from './conclusion-view.page';

describe('ConclusionViewPage', () => {
  let component: ConclusionViewPage;
  let fixture: ComponentFixture<ConclusionViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConclusionViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConclusionViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
