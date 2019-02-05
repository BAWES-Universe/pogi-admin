import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentViewPage } from './agent-view.page';

describe('AgentViewPage', () => {
  let component: AgentViewPage;
  let fixture: ComponentFixture<AgentViewPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AgentViewPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentViewPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
