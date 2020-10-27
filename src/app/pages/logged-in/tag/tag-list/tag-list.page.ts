import { Component, OnInit } from '@angular/core';
import { LoadingController, AlertController, ToastController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//services 
import { CommonService } from 'src/app/services/common.service';
import { TagService } from 'src/app/services/logged-in/tag.service';
//models 
import { Tag } from 'src/app/models/tag';
//pages
import { TagFormPage } from '../tag-form/tag-form.page';


@Component({
  selector: 'page-tag-list',
  templateUrl: './tag-list.page.html',
  styleUrls: ['./tag-list.page.scss'],
})
@PreLoad('TagFormPage')
@PreLoad('TagViewPage')
export class TagListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  public tags: Tag[];

  public keyword: string;

  constructor(
    public router: Router,
    public commonService: CommonService,
    public tagService: TagService,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController
  ) { }

  ngOnInit() {
    this.loadData(this.currentPage);
  }

  onSearchInput(ev: any) {
    this.tags = [];
    this.loadData(1);
    this.keyword = ev.target.value;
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
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.tags = response.json();
    },
      error => { },
      () => { this.loading = false; }
    );
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {

    this.loading = true;

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.tagService.list(this.currentPage, this.keyword).subscribe(response => {
      for (let tag of response.json()) {
        this.tags.push(tag);
      }
      infiniteScroll.target.complete();

      this.loading = false;
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['tag-view', model.tag_uuid]);
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: TagFormPage,
      componentProps: {
        model: new Tag
      }
    });
    modal.onDidDismiss().then(e => {
      let data = e.data; 

      if (data && data['refresh']) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Edit tag 
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: TagFormPage,
      componentProps: {
        model: model, 
        tag_uuid: model.tag_uuid
      }
    });
    modal.onDidDismiss().then(e => {
      let data = e.data; 
      
      if (data && data['refresh']) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Delete tag
   * @param model 
   */
  async delete(model) {

    let confirm = await this._alertCtrl.create({
      header: 'Delete Tag?',
      message: 'Are you sure you want to delete this Tag?',
      buttons: [
        {
          text: 'Yes',
          handler: () => this.deleteConfirmed(model)
        },
        {
          text: 'No'
        }
      ]
    });
    confirm.present();
  }

  /**
   * Delete confirmed 
   * @param model 
   */
  async deleteConfirmed(model) {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.tagService.delete(model.tag_uuid).subscribe(jsonResp => {
      loader.dismiss();

      if (jsonResp.operation == 'error') {
        this._alertCtrl.create({
          header: 'Deletion Error!',
          message: this.commonService.errorMessage(jsonResp.message),
          buttons: ['OK']
        }).then(alert => alert.present());
      }

      if (jsonResp.operation == 'success') {
        this._toastCtrl.create({
          message: jsonResp.message,
          duration: 3000
        }).then(toast => toast.present());

        this.loadData(1);//load first page
      }
    });
  }
}
