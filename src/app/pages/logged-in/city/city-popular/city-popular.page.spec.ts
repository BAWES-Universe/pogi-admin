import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CityPopularPage } from './city-popular.page';

describe('CityPopularPage', () => {
  let component: CityPopularPage;
  let fixture: ComponentFixture<CityPopularPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CityPopularPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CityPopularPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
