import { Component } from '@angular/core';
import {
    NavController,
    ModalController,
    IonicPage, ToastController, LoadingController, AlertController
} from 'ionic-angular';
// Providers
import { RoleGroupService } from '../../../../providers/logged-in/role.group.service';
// Models
import { RoleGroup } from '../../../../models/role.group';
import { CommonService } from '../../../../providers/common.service';

@IonicPage({
    name: 'role-group-list',
    segment: 'role-group-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-role-group-list',
  templateUrl: 'role-group-list.html'
})
export class RoleGroupListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;

  public roleGroups: RoleGroup[];

  constructor(
    public navCtrl: NavController,
    private commonService: CommonService,
    public roleGroupService: RoleGroupService,
    private _modalCtrl: ModalController,
    private _toastCtrl: ToastController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
  ) {}

  ionViewWillEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * load role list
   * @param page 
   */
  loadData(page: number) {
    // Load list of role
    this.loading = true;
    this.roleGroupService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.roleGroups = response.json();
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

    this.roleGroupService.list(this.currentPage).subscribe(response => {      
      for(let role of response.json()) {
        this.roleGroups.push(role);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push('role-group-view', {
      'model': model,
      'role_group_uuid': model.role_group_uuid
    });
  }

  /**
   * When its selected
   */
  roleListPage(){
    // Load Detail Page
    this.navCtrl.push('role-list');
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create('role-group-form', {
      model: new RoleGroup()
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
    let modal = this._modalCtrl.create('role-group-form', {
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
            title: 'Delete Role Group?',
            message: 'Are you sure you want to delete this Role Group?',
            buttons: [
                {
                    text: 'Yes',
                    handler: () => {
                        this.roleGroupService.delete(model.role_group_uuid).subscribe(jsonResp => {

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
