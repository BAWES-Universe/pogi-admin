import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TagFormPage } from './tag-form.page';

describe('TagFormPage', () => {
  let component: TagFormPage;
  let fixture: ComponentFixture<TagFormPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TagFormPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TagFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
