import { Component } from '@angular/core';
import {
    NavController,
    ModalController,
    ToastController,
    AlertController,
    LoadingController,
    IonicPage
} from 'ionic-angular';
// Providers
import { DegreeService } from '../../../../providers/logged-in/degree.service';
// Models
import { Degree } from '../../../../models/degree';

@IonicPage({
    name: 'degree-list',
    segment: 'degree-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-degree-list',
  templateUrl: 'degree-list.html'
})
export class DegreeListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;

  public degrees: Degree[];

  constructor(
    public navCtrl: NavController,
    public degreeService: DegreeService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load degree list
   * @param page 
   */
  loadData(page: number) {
    // Load list of degree
    this.loading = true;
    this.degreeService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.degrees = response.json();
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

    this.degreeService.list(this.currentPage).subscribe(response => {      
      for(let degree of response.json()) {
        this.degrees.push(degree);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push('degree-view', {
      'model': model
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create('degree-form', {
      model: new Degree()
    });
    // Refresh List if required
    modal.onDidDismiss(data => {
      if (data) {
        if (data.refresh) {
          this.loadData(1);//load first page
        }
      }
    });
    modal.present();
  }

  /**
   * Edit degree 
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create('degree-form', {
      model: model
    });
    // Refresh List if required
    modal.onDidDismiss(data => {
      if (data) {
        if (data.refresh) {
          this.loadData(1);//load first page
        }
      }
    });
    modal.present();
  }

  /**
   * Delete degree
   * @param model 
   */
  delete(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete Degree?',
      message: 'Are you sure you want to delete this Degree?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.degreeService.delete(model.degree_uuid).subscribe(jsonResp => {
              loader.dismiss();

              if (jsonResp.operation == 'error') {
                let alert = this._alertCtrl.create({
                  title: 'Deletion Error!',
                  subTitle: jsonResp.message,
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
            });
          }
        },
        {
          text: 'No',
          handler: () => {
            this.loadData(1);//load first page
            loader.dismiss();
          }
        }
      ]
    });
    confirm.present();
  }
}
