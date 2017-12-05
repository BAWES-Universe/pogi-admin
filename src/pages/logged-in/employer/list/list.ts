import { Component } from '@angular/core';
import { NavController, LoadingController } from 'ionic-angular';
// Pages
import { EmployerViewPage } from '../view/view';
// Providers
import { EmployerService } from '../../../../providers/logged-in/employer.service';
// Models
import { Employer } from '../../../../models/employer';


@Component({
  selector: 'page-employer-list',
  templateUrl: 'list.html'
})
export class EmployerListPage {

  public currentPage = 1;
  public totalPage = 0;

  public employers: Employer[];

  constructor(
    public navCtrl: NavController,
    public employerService: EmployerService,
    private _loadingCtrl: LoadingController,
  ) {}

  ionViewDidLoad() {

  }
  ionViewWillEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * load agent list
   * @param page 
   */
  loadData(page: number) {
    // Load list of agent
    let loader = this._loadingCtrl.create();
    loader.present();
    this.employerService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.employers = response.json();
    },
    error => {},
    () => {loader.dismiss();}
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

    this.employerService.list(this.currentPage).subscribe(response => {      
      for(let employer of response.json()) {
        this.employers.push(employer);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push(EmployerViewPage, {
      'model': model
    });
  }
}
