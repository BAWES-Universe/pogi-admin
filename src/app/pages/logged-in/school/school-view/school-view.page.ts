import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
//services 
import { SchoolService } from 'src/app/services/logged-in/school.service';
//models
import { School } from 'src/app/models/school';


@Component({
  selector: 'page-school-view',
  templateUrl: './school-view.page.html',
  styleUrls: ['./school-view.page.scss'],
})
export class SchoolViewPage implements OnInit {

  public loading: boolean = false;

  public school_uuid: string;
  public school: School;

  constructor(
    private route: ActivatedRoute,
    private schoolService: SchoolService
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() { 
    //this.school = params.get('model');
    this.school_uuid = this.route.snapshot.paramMap.get('school_uuid');

    if (!this.school)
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
    });
  }
}
