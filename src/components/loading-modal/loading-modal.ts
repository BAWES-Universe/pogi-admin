import { Component, Input } from '@angular/core';

/**
 * Generated class for the LoadingModalComponent component.
 *
 * See https://angular.io/api/core/Component for more info on Angular
 * Components.
 */
@Component({
  selector: 'loading-modal',
  templateUrl: 'loading-modal.html'
})
export class LoadingModalComponent {

  @Input() type: string;
  @Input() loading: boolean;

  constructor() {}
 
  show(){
    this.loading = true;
  }
 
  hide(){
    this.loading = false;
  }

}
