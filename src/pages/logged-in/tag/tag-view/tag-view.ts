import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import { Tag } from '../../../../models/tag';

@Component({
  selector: 'page-tag-view',
  templateUrl: 'tag-view.html'
})
export class TagViewPage {
  
  public tag: Tag;

  constructor(
    params: NavParams
  ) {
    this.tag = params.get('model');
  }
}
