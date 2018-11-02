import { Component } from '@angular/core';
import {
    NavController,
    ModalController,
    IonicPage, ToastController, LoadingController, AlertController
} from 'ionic-angular';
// Providers
import { RoleService } from '../../../../providers/logged-in/role.service';
// Models
import { Role } from '../../../../models/role';
import { CommonService } from '../../../../providers/common.service';

@IonicPage({
    name: 'role-list',
    segment: 'role-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-role-list',
  templateUrl: 'role-list.html'
})
export class RoleListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;

  public roles: Role[];

  private query: string = '';

  public keyword: string;
  public data_source;

  constructor(
    public navCtrl: NavController,
    private commonService: CommonService,
    public roleService: RoleService,
    private _modalCtrl: ModalController,
    private _toastCtrl: ToastController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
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
        this.roles = [];
        this.loadData(1);
    }

  /**
   * load role list
   * @param page 
   */
  loadData(page: number) {
    // Load list of role
    this.loading = true;
    this.roleService.list(page, { data_source: this.data_source, keyword: this.query }).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.roles = response.json();
    },
    error => {},
    () => {
      this.loading = false;
    });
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

    this.roleService.list(this.currentPage).subscribe(response => {      
      for(let role of response.json()) {
        this.roles.push(role);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create('role-form', {
      model: new Role()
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
   * Edit role 
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create('role-form', {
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
   * Delete role
   * @param model
   */
  delete(model) {
      let loader = this._loadingCtrl.create();
      loader.present();
      let confirm = this._alertCtrl.create({
          title: 'Delete Role?',
          message: 'Are you sure you want to delete this Role?',
          buttons: [
              {
                  text: 'Yes',
                  handler: () => {
                      this.roleService.delete(model.role_uuid).subscribe(jsonResp => {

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
                          },
                          error1 => {},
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
