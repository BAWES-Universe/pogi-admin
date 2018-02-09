import { Component } from '@angular/core';
import { NavController, LoadingController, AlertController } from 'ionic-angular';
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
  public totalEmployers: number;
  public loading: boolean = false;

  public employers: Employer[];

  private synchLoader = null;//loader for synchronization

  constructor(
    public navCtrl: NavController,
    public employerService: EmployerService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ) {}

  ionViewWillEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * load agent list
   * @param page 
   */
  loadData(page: number) {
    // Load list of agent
    this.loading = true;
    this.employerService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.totalEmployers = response.headers.get('X-Pagination-Total-Count');
      this.employers = response.json();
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

  /**
  * Synch city with algolia 
  * @param offset 
  */
  synch(offset = 0) {

    let limit = 20;//update this based on server performance and no of employers 

    if (!this.synchLoader) {
      this.synchLoader = this._loadingCtrl.create({
        'content': 'Progress: ' + offset + '/' + this.totalEmployers + ' Synchronized'
      });
      this.synchLoader.present();
    }

    //call employer service to synch 

    this.employerService.synch(offset, limit).subscribe(result => {

      offset += limit;

      //if more employers there to synch call function recursively and update loading message 

      if (result.operation == 'success' && offset < this.totalEmployers) {
        this.synchLoader.setContent('Progress: ' + offset + '/' + this.totalEmployers+ ' Synchronized');
        this.synch(offset);
      }

      //all employers synched 

      if (offset >= this.totalEmployers) {
        this.synchLoader.dismiss();
        this.synchLoader = null;

        let alert = this._alertCtrl.create({
          title: 'Success',
          subTitle: this.totalEmployers + ' Employers got synchronized',
          buttons: ['Okay']
        });
        alert.present();
      }
    });
  }
}
