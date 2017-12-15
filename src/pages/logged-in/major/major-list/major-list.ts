import { Component } from '@angular/core';
import { NavController, ModalController, ToastController, AlertController, LoadingController } from 'ionic-angular';
// Pages
import { MajorViewPage } from '../major-view/major-view';
import { MajorFormPage } from '../major-form/major-form';
// Providers
import { MajorService } from '../../../../providers/logged-in/major.service';
// Models
import { Major } from '../../../../models/major';

@Component({
  selector: 'page-major-list',
  templateUrl: 'major-list.html'
})
export class MajorListPage {

  public currentPage = 1;
  public totalPage = 0;
  public totalMajors = 0;

  private query: string = '';

  public majors: Major[];

  private synchLoader = null;//loader for synchronization

  constructor(
    public navCtrl: NavController,
    public majorService: MajorService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * Load the items
   * @param {*} ev 
   * @memberof SearchItemPage
   */
  onSearchInput(ev: any) {
    // Load new set of items based on user input 
    this.majors = [];
    this.loadData(1);
  }

  /**
   * load major list
   * @param page 
   */
  loadData(page: number) {
    // Load list of major
    let loader = this._loadingCtrl.create();
    loader.present();
    this.majorService.list(page, this.query).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.totalMajors = response.headers.get('X-Pagination-Total-Count');
      this.majors = response.json();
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

    this.majorService.list(this.currentPage, this.query).subscribe(response => {      
      for(let major of response.json()) {
        this.majors.push(major);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push(MajorViewPage, {
      'model': model
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create(MajorFormPage, {
      model: new Major()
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
   * Edit major 
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create(MajorFormPage, {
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
   * Delete major
   * @param model 
   */
  delete(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete Major?',
      message: 'Are you sure you want to delete this Major?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.majorService.delete(model.major_id).subscribe(jsonResp => {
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


  /**
   * Synch city with algolia 
   * @param offset 
   */
  synch(offset = 0) {
    
    let limit = 20;//update this based on server performance and no of cities 
   
    if(!this.synchLoader)
    {
      this.synchLoader = this._loadingCtrl.create({
        'content': 'Progress: ' + offset + '/' + this.totalMajors + ' Synchronized'
      });
      this.synchLoader.present();
    }    

    //call major service to synch 

    this.majorService.synch(offset, limit).subscribe(result => {

      offset += limit;

      //if more majors there to synch call function recursively and update loading message 

      if(result.operation == 'success' && offset < this.totalMajors) {
        this.synchLoader.setContent('Progress: ' + offset + '/' + this.totalMajors + ' Synchronized');
        this.synch(offset);
      }
  
      //all cities synched 

      if(offset >= this.totalMajors)
      {
        this.synchLoader.dismiss();
        this.synchLoader = null;

        let alert = this._alertCtrl.create({
          title: 'Success',
          subTitle: this.totalMajors + ' Majors got synchronized',
          buttons: ['Okay']
        });
        alert.present();        
      }
    });
  }
}
