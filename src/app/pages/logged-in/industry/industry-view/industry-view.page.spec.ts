import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IndustryViewPage } from './industry-view.page';

describe('IndustryViewPage', () => {
  let component: IndustryViewPage;
  let fixture: ComponentFixture<IndustryViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IndustryViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IndustryViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
