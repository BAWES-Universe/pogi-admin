import { Component } from '@angular/core';
import { IonicPage, NavParams } from 'ionic-angular';
// Models
import { School } from "../../../../models/school";
//Services 
import { SchoolService } from '../../../../providers/logged-in/school.service';

@IonicPage({
    name: 'school-view',
    segment: 'school-view/:school_uuid',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-school-view',
  templateUrl: 'view.html'
})
export class SchoolViewPage {
  
  public loading: boolean = false; 

  public school_uuid: string; 
  public school: School;

  constructor(
    params: NavParams,
    private schoolService: SchoolService
  ) {
    this.school = params.get('model');
    this.school_uuid = params.get('school_uuid');
  }

  ionViewDidLoad() {
    if(!this.school)
      this.loadDetail();
  }

  /**
   * Load school details 
   */
  loadDetail() {
    this.loading = true; 

    this.schoolService.view(this.school_uuid).subscribe(data => {
      this.loading = false; 

      this.school = data; 
    })
  }
}
