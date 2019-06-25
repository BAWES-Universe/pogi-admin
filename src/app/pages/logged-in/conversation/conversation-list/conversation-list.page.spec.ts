import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConversationListPage } from './conversation-list.page';

describe('ConversationViewPage', () => {
  let component: ConversationListPage;
  let fixture: ComponentFixture<ConversationListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConversationListPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConversationListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
