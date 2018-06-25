import { Component } from '@angular/core';
import {IonicPage, NavParams} from 'ionic-angular';
// Models
import { Tag } from '../../../../models/tag';

@IonicPage({
    name: 'tag-view',
    segment: 'tag-view',
    defaultHistory: [],
    priority: 'low'
})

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
