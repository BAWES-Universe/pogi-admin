import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CountryViewPage } from './country-view.page';

describe('CountryViewPage', () => {
  let component: CountryViewPage;
  let fixture: ComponentFixture<CountryViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CountryViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CountryViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
