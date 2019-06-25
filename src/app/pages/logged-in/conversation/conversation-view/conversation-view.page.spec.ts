import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConversationViewPage } from './conversation-view.page';

describe('ConversationViewPage', () => {
  let component: ConversationViewPage;
  let fixture: ComponentFixture<ConversationViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConversationViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConversationViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
