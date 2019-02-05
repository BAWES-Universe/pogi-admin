import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TagViewPage } from './tag-view.page';

describe('TagViewPage', () => {
  let component: TagViewPage;
  let fixture: ComponentFixture<TagViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TagViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TagViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
