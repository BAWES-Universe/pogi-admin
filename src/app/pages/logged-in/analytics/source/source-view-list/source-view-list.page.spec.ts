import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {async, ComponentFixture, TestBed} from '@angular/core/testing';

import {SourceViewListPage} from './source-view-list.page';

describe('SourceViewListPage', () => {
  let component: SourceViewListPage;
  let fixture: ComponentFixture<SourceViewListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [SourceViewListPage],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SourceViewListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
