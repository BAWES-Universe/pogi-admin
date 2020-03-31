import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
// services
import { MajorService } from 'src/app/services/logged-in/major.service';
// models
import { Major } from 'src/app/models/major';


@Component({
  selector: 'page-major-view',
  templateUrl: './major-view.page.html',
  styleUrls: ['./major-view.page.scss'],
})
export class MajorViewPage implements OnInit {

  public major: Major;
  public loading = false;
  public major_uuid: string;

  constructor(
    public route: ActivatedRoute,
    public majorService: MajorService,
  ) {
  }

  ngOnInit() {
  }

  ionViewDidEnter() {
    // this.major = params.get('model');
    this.major_uuid = this.route.snapshot.paramMap.get('major_uuid');

    this.loadData();
  }

  /**
   * Load major details
   */
  async loadData() {
    this.loading = true;

    this.majorService.view(this.major_uuid).subscribe(data => {
      this.loading = false;
      this.major = data;
    }, _ => {
      this.loading = false;
    });
  }
}
