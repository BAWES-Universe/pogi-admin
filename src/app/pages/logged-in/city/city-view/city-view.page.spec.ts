import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CityViewPage } from './city-view.page';

describe('CityViewPage', () => {
  let component: CityViewPage;
  let fixture: ComponentFixture<CityViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CityViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CityViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
