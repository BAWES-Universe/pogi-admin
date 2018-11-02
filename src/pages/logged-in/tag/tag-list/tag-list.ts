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
import { TagService } from '../../../../providers/logged-in/tag.service';
// Models
import { Tag } from '../../../../models/tag';
import { CommonService } from '../../../../providers/common.service';

@IonicPage({
    name: 'tag-list',
    segment: 'tag-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-tag-list',
  templateUrl: 'tag-list.html'
})
export class TagListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading : boolean = false;

  public tags: Tag[];

  public keyword: string;

  constructor(
    public navCtrl: NavController,
    private commonService: CommonService,
    public tagService: TagService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }
  
  onSearchInput(ev: any) {
    this.tags = [];
    this.loadData(1);
  }

  /**
   * load tag list
   * @param page 
   */
  loadData(page: number) {
    // Load list of tag
    this.loading = true;
    this.tagService.list(page, this.keyword).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.tags = response.json();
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

    this.tagService.list(this.currentPage, this.keyword).subscribe(response => {      
      for(let tag of response.json()) {
        this.tags.push(tag);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push('tag-view', {
      'model': model,
      'tag_uuid': model.tag_uuid
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create('tag-form', {
      model: new Tag()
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
   * Edit tag 
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create('tag-form', {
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
   * Delete tag
   * @param model 
   */
  delete(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete Tag?',
      message: 'Are you sure you want to delete this Tag?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.tagService.delete(model.tag_uuid).subscribe(jsonResp => {
              loader.dismissAll();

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
            });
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
