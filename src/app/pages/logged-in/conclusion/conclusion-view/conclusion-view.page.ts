import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
// models
import { Conclusion } from 'src/app/models/conclusion';
// services
import { ConclusionService } from 'src/app/services/logged-in/conclusion.service';


@Component({
    selector: 'app-conclusion-view',
    templateUrl: './conclusion-view.page.html',
    styleUrls: ['./conclusion-view.page.scss'],
})
export class ConclusionViewPage implements OnInit {

    public conclusion_uuid: string;

  public conclusion: Conclusion;
  public loading = false;

    constructor(
        public route: ActivatedRoute,
        public conclusionService: ConclusionService
    ) { }

    ngOnInit() { }

  ionViewDidEnter() {
    this.conclusion_uuid = this.route.snapshot.paramMap.get('conclusion_uuid');
    // this.conclusion = params.get('model');

    this.loadData();
  }

  /**
   * Load conclustion data
   */
    async loadData() {
    this.loading = true;

        this.conclusionService.view(this.conclusion_uuid).subscribe(data => {
            this.conclusion = data;
        },
        error => { },
        () => {
          this.loading = false;
        });
    }
}
