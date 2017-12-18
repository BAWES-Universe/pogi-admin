import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';

// Pages
import { PaymentViewPage } from '../view/view';

// Providers
import { PaymentService } from '../../../../providers/logged-in/payment.service';

// Models
import { Payment } from '../../../../models/payment';

@Component({
  selector: 'page-payment-list',
  templateUrl: 'list.html'
})
export class PaymentListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;
  public payments: Payment[];

  constructor(
    public navCtrl: NavController,
    public paymentService: PaymentService
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load payments
   * @param page 
   */
  loadData(page: number) {
    this.loading = true;
    this.paymentService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.payments = response.json();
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

    this.paymentService.list(this.currentPage).subscribe(response => {
      for(let payments of response.json()) {
        this.payments.push(payments);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push(PaymentViewPage, {
      'model': model
    });
  }
}
