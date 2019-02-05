import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IndustryListPage } from './industry-list.page';

describe('IndustryListPage', () => {
  let component: IndustryListPage;
  let fixture: ComponentFixture<IndustryListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IndustryListPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IndustryListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
