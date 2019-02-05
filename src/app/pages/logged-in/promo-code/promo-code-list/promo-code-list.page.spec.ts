import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PromoCodeListPage } from './promo-code-list.page';

describe('PromoCodeListPage', () => {
  let component: PromoCodeListPage;
  let fixture: ComponentFixture<PromoCodeListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PromoCodeListPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PromoCodeListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
