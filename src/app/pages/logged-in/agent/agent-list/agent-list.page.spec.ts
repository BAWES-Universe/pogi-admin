import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentListPage } from './agent-list.page';

describe('AgentListPage', () => {
  let component: AgentListPage;
  let fixture: ComponentFixture<AgentListPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AgentListPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
