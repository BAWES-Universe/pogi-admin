import {Component, OnInit} from '@angular/core';
import {AlertController, ModalController} from '@ionic/angular';
import {Router} from '@angular/router';
// services
import {AnalyticsService} from '../../../../../services/logged-in/ayalytics.service';


@Component({
  selector: 'page-source-view-list',
  templateUrl: './source-view-list.page.html',
  styleUrls: ['./source-view-list.page.scss'],
})
export class SourceViewListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading = false;
  public views: any[];

  public filterParams = {
    card: null,
  };

  constructor(
    public router: Router,
    public modalCtrl: ModalController,
    public alertCtrl: AlertController,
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
      url += '&view=' + encodeURIComponent(this.filterParams.card);
    }

    return url;
  }

  /**
   * load payments
   * @param page
   */
  loadData(page: number) {

    this.views = [];

    this.loading = true;
    this.analyticsService.sourceViewList(page, this.urlParams()).subscribe(response => {
        this.currentPage = page;
        this.totalPage = response.headers.get('X-Pagination-Page-Count');
        this.views = response.json();
      },
      error => {
      },
      () => {
        this.loading = false;
      }
    );
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.loading = true;

    this.analyticsService.sourceViewList(this.currentPage, this.urlParams()).subscribe(response => {
      for (const data of response.json()) {
        this.views.push(data);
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
            this.analyticsService.emptySourceViewTable().subscribe(response => {
              this.loadData(1);
            });
          }
        }
      ]
    });
    await alert.present();
  }
}
