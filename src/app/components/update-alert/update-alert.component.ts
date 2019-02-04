import { Component, OnInit, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'update-alert',
  templateUrl: './update-alert.component.html',
  styleUrls: ['./update-alert.component.scss']
})
export class UpdateAlertComponent implements OnInit {

  @Output() onRefresh: EventEmitter<any> = new EventEmitter();
  @Output() onClose: EventEmitter<any> = new EventEmitter();

  constructor() {
  }

  ngOnInit() {

  }

  /**
   * Reload app 
   */
  refresh() {
      this.onRefresh.emit();
  }

  close() {
      this.onClose.emit();
  }
}