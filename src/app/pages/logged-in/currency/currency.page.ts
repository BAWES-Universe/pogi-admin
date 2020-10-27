import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
//services
import { CurrencyService } from 'src/app/services/logged-in/currency.service';
import { CommonService } from 'src/app/services/common.service';
//models
import { Currency } from 'src/app/models/currency';


@Component({
  selector: 'app-currency',
  templateUrl: './currency.page.html',
  styleUrls: ['./currency.page.scss'],
})
export class CurrencyPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  public currencies: Currency[];

  constructor(
    public router: Router,
    public alertCtrl: AlertController,
    public currencyService: CurrencyService,
    public commonService: CommonService
  ) {}

  ngOnInit() {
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
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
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
      return infiniteScroll.target.complete();
    }
    
    this.currentPage++;

    this.currencyService.list(this.currentPage).subscribe(response => {      
      for(let currency of response.json()) {
        this.currencies.push(currency);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * Update sort order
   * @param currency 
   */
  async updateSortOrder(currency) {
    let alert = await this.alertCtrl.create({
      header: 'Change sort order',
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
                
                this.alertCtrl.create({
                  message: this.commonService.errorMessage(response.message),
                  buttons: ["Ok"]
                }).then(prompt => prompt.present());
              }
            });
          }
        }
      ]
    });
    alert.present();
  }
}
