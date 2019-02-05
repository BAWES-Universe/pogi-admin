import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
//services
import { JobTypeService } from 'src/app/services/logged-in/job.type.service';
//models
import { JobType } from 'src/app/models/job.type';


@Component({
  selector: 'page-job-type-view',
  templateUrl: './job-type-view.page.html',
  styleUrls: ['./job-type-view.page.scss'],
})
export class JobTypeViewPage implements OnInit {

  private job_type_uuid: string;

  private loading: boolean = false;

  public jobType: JobType;

  constructor(
    private route: ActivatedRoute,
    private jobTypeService: JobTypeService
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() {
    //this.jobType = params.get('model');
    this.job_type_uuid = this.route.snapshot.paramMap.get('job_type_uuid');

    this.loadData();
  }

  loadData() {
    this.loading = true;

    this.jobTypeService.view(this.job_type_uuid).subscribe(response => {
      this.loading = false;

      this.jobType = response;
    })
  }
}
