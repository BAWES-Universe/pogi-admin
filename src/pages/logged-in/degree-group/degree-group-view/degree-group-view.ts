import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import { DegreeGroup } from '../../../../models/degree.group';

@Component({
  selector: 'page-degree-group-view',
  templateUrl: 'degree-group-view.html'
})
export class DegreeGroupViewPage {
  
  public degree_group: DegreeGroup;

  constructor(
    params: NavParams
  ) {
    this.degree_group = params.get('model');
  }
}
