import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import {School} from "../../../../models/school";

@Component({
  selector: 'page-school-view',
  templateUrl: 'view.html'
})
export class SchoolViewPage {
  
  public school: School;

  constructor(
    params: NavParams
  ) {
    this.school = params.get('model');
  }
}
