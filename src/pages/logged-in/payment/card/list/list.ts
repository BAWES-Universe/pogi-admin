import { Component } from '@angular/core';
import {IonicPage, ModalController, NavController} from 'ionic-angular';
// Providers
import { PaymentService } from '../../../../../providers/logged-in/payment.service';


@IonicPage({
    name: 'credit-card-list',
    segment: 'credit-card-list',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-card-list',
  templateUrl: 'list.html'
})
export class CardListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;
  public cards: any[];

  public filterParams = {
    card: null,
  };

  constructor(
    public navCtrl: NavController,
    public modalCtrl: ModalController, 
    public paymentService: PaymentService
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }
  
  /**
   * Reset filter
   */
  resetFilter() {
    this.filterParams = {
      card : null,
    };
    this.loadData(1);    
  }
  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    let url = '';
    
    if(this.filterParams.card)
      url += '&card=' + this.filterParams.card;   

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
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.cards = response.json();
    },
    error => {},
    () => {this.loading = false;}
    );
  } 

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {    
    
    if(this.currentPage == this.totalPage)
    {
      return infiniteScroll.complete();
    }
    
    this.currentPage++;

    this.paymentService.listCards(this.currentPage, this.urlParams()).subscribe(response => {
      for(let card of response.json()) {
        this.cards.push(card);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push('card-detail', {
      'card': model
    });
  }
}
