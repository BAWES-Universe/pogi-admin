import { Component } from '@angular/core';
import {IonicPage, NavParams} from 'ionic-angular';
// Models
import {School} from "../../../../models/school";

@IonicPage({
    name: 'school-view',
    segment: 'school-view',
    defaultHistory: [],
    priority: 'low'
})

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
