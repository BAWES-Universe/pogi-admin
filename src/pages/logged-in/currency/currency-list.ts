import { Component } from '@angular/core';
import {IonicPage, NavController, AlertController} from 'ionic-angular';
// Providers
import { CurrencyService } from '../../../providers/logged-in/currency.service';
// Models
import { Currency } from '../../../models/currency';


@IonicPage({
    name: 'currency-list',
    segment: 'currency-list',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-currency-list',
  templateUrl: 'currency-list.html'
})
export class CurrencyListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  public currencies: Currency[];

  constructor(
    public navCtrl: NavController,
    private alertCtrl: AlertController,
    public currencyService: CurrencyService
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load currency list
   * @param page 
   */
  loadData(page: number) {
    // Load list of currency
    this.loading = true;
    this.currencyService.list(page).subscribe(response => {
      this.currencies = response.json();
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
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

    this.currencyService.list(this.currentPage).subscribe(response => {      
      for(let currency of response.json()) {
        this.currencies.push(currency);
      }
      infiniteScroll.complete();
    });
  }

  updateSortOrder(currency) {
    let alert = this.alertCtrl.create({
      title: 'Change sort order',
      inputs: [
        {
          name: 'sort_order',
          placeholder: 'Sort Order'
        }
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Submit',
          handler: data => {

            currency.sort_order = data.sort_order; 

            this.currencyService.update(currency).subscribe(response => {
              if(response.operation != 'success') {
                var html = '';

                for (let i in response.message) {
                  for (let j of response.message[i]) {
                    html += j + '<br />';
                  }
                }
                
                //failer text
                let prompt = this.alertCtrl.create({
                  message: html,
                  buttons: ["Ok"]
                });
                prompt.present();
              }
            });
          }
        }
      ]
    });
    alert.present();
  }
}
