import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
//services
import { PaymentService } from 'src/app/services/logged-in/payment.service';


@Component({
  selector: 'page-card-list',
  templateUrl: './card-list.page.html',
  styleUrls: ['./card-list.page.scss'],
})
export class CardListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;
  public cards: any[];

  public filterParams = {
    card: null,
  };

  constructor(
    public router: Router,
    public modalCtrl: ModalController,
    public paymentService: PaymentService
  ) { }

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

    if (this.filterParams.card)
      url += '&card=' + encodeURIComponent(this.filterParams.card);

    return url;
  }

  /**
   * load payments
   * @param page 
   */
  loadData(page: number) {

    this.cards = [];

    this.loading = true;
    this.paymentService.listCards(page, this.urlParams()).subscribe(response => {
      this.currentPage = page;
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.cards = response.json();
    },
      error => { },
      () => { this.loading = false; }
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

    this.paymentService.listCards(this.currentPage, this.urlParams()).subscribe(response => {
      for (let card of response.json()) {
        this.cards.push(card);
      }

      this.loading = false;

      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['card-detail', model.stripe_source_uuid]);
  }
}
