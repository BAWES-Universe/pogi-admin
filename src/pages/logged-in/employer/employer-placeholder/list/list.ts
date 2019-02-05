import { Component } from '@angular/core';
import {NavController, ToastController, AlertController, LoadingController, IonicPage} from 'ionic-angular';
// Providers
import { EmployerPlaceholderService } from '../../../../../providers/logged-in/employer.placeholder.service';
// Models
import { EmployerPlaceholder } from '../../../../../models/employer.placeholder';
import { CommonService } from '../../../../../providers/common.service';

@IonicPage({
    name: 'employer-placeholder-list',
    segment: 'employer-placeholder-list',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-employer-placeholder-list',
  templateUrl: 'list.html'
})
export class EmployerPlaceholderListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;

  public employerPlaceholders: EmployerPlaceholder[];

  constructor(
    public navCtrl: NavController,
    private commonService: CommonService,
    public employerPlaceholderService: EmployerPlaceholderService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController
  ) {}

  ionViewWillEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * load major list
   * @param page 
   */
  loadData(page: number) {
    // Load list of major
    this.employerPlaceholders = [];
    this.loading = true;
    this.employerPlaceholderService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.employerPlaceholders = response.json();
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

    this.employerPlaceholderService.list(this.currentPage).subscribe(response => {
      for(let employerPlaceholder of response.json()) {
        this.employerPlaceholders.push(employerPlaceholder);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * Loads the create page
   */
  create() {
    this.navCtrl.push('employer-placeholder-form', {
      model: new EmployerPlaceholder()
    });
  }

  /**
   * Edit major 
   * @param model 
   */
  edit(model) {
    this.navCtrl.push('employer-placeholder-form', {
      model: model
    });
  }

  /**
   * Delete major
   * @param model 
   */
  delete(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete Employer Placeholder?',
      message: 'Are you sure you want to delete this Employer Placeholder?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.employerPlaceholderService.delete(model.employer_placeholder_uuid).subscribe(jsonResp => {

              if (jsonResp.operation == 'error') {
                let alert = this._alertCtrl.create({
                  title: 'Deletion Error!',
                  message: this.commonService.errorMessage(jsonResp.message),
                  buttons: ['OK']
                });
                alert.present();
              }

              if (jsonResp.operation == 'success') {
                let toast = this._toastCtrl.create({
                  message: jsonResp.message,
                  duration: 3000
                });
                toast.present();
              }
              this.loadData(1);//load first page
            },error1 => {},
                ()=>{loader.dismissAll();}
                );
          }
        },
        {
          text: 'No',
          handler: () => {
            this.loadData(1);//load first page
            loader.dismissAll();
          }
        }
      ]
    });
    confirm.present();
  }
}
