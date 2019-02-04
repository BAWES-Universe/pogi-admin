import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LanguageViewPage } from './language-view.page';

describe('LanguageViewPage', () => {
  let component: LanguageViewPage;
  let fixture: ComponentFixture<LanguageViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LanguageViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LanguageViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
