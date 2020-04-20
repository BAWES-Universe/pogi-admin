import {Component, OnInit} from '@angular/core';
import {AlertController, ModalController} from '@ionic/angular';
import {Router} from '@angular/router';
// services
import {AnalyticsService} from '../../../../../services/logged-in/ayalytics.service';


@Component({
  selector: 'page-job-impression-list',
  templateUrl: './job-impression-list.page.html',
  styleUrls: ['./job-impression-list.page.scss'],
})
export class JobImpressionListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading = false;
  public impressions: any[];

  public filterParams = {
    card: null,
  };

  constructor(
    public router: Router,
    public alertCtrl: AlertController,
    public modalCtrl: ModalController,
    public analyticsService: AnalyticsService
  ) {
  }

  ngOnInit() {
    this.loadData(this.currentPage);
  }

  /**
   * Reset filter
   */
  resetFilter() {
    this.filterParams = {
      card: null,
    };
    this.loadData(1);
  }

  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    let url = '';

    if (this.filterParams.card) {
      url += '&impression=' + encodeURIComponent(this.filterParams.card);
    }

    return url;
  }

  /**
   * load payments
   * @param page
   */
  loadData(page: number) {

    this.impressions = [];

    this.loading = true;
    this.analyticsService.jobImpressionList(page, this.urlParams()).subscribe(response => {
        this.currentPage = page;
        this.totalPage = response.headers.get('X-Pagination-Page-Count');
        this.impressions = response.json();
      },
      error => {
      },
      () => {
        this.loading = false;
      }
    );
  }

  /**
   * Infinite scroll functionality
   * @param infiniteScroll
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.loading = true;

    this.analyticsService.jobImpressionList(this.currentPage, this.urlParams()).subscribe(response => {
      for (const data of response.json()) {
        this.impressions.push(data);
      }

      this.loading = false;

      infiniteScroll.target.complete();
    });
  }

  async removeData() {
    const alert = await this.alertCtrl.create({
      header: 'Confirm!',
      message: 'Are you sure to remove all data?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary',
          handler: (blah) => {
            console.log('Confirm Cancel: blah');
          }
        }, {
          text: 'yes',
          handler: () => {
            this.analyticsService.emptyJobImpressionTable().subscribe(response => {
              this.loadData(1);
            });
          }
        }
      ]
    });
    await alert.present();
  }
}
