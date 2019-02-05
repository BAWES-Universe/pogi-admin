import { Component, OnInit } from '@angular/core';
import { ModalController, ToastController, LoadingController, AlertController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
//services 
import { CommonService } from 'src/app/services/common.service';
import { RoleService } from 'src/app/services/logged-in/role.service';
//models 
import { Role } from 'src/app/models/role';
import { RoleFormPage } from '../role-form/role-form.page';


@Component({
  selector: 'page-role-list',
  templateUrl: './role-list.page.html',
  styleUrls: ['./role-list.page.scss'],
})
export class RoleListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  public roles: Role[];

  private query: string = '';

  public keyword: string;
  public data_source;

  constructor(
    private route: ActivatedRoute,
    private commonService: CommonService,
    public roleService: RoleService,
    private _modalCtrl: ModalController,
    private _toastCtrl: ToastController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ) { }

  ngOnInit() {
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
    this.query = ev.target.value;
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
      error => { },
      () => {
        this.loading = false;
      });
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.roleService.list(this.currentPage).subscribe(response => {
      for (let role of response.json()) {
        this.roles.push(role);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: RoleFormPage,
      componentProps: {
        model: new Role
      }
    });
    // Refresh List if required
    modal.onDidDismiss().then(e => {
      let data = e.data; 

      if (data && data['refresh']) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Edit role 
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: RoleFormPage,
      componentProps: {
        model: model,
        role_uuid: model.role_uuid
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
   * Delete role
   * @param model
   */
  async delete(model) {

    let confirm = await this._alertCtrl.create({
      header: 'Delete Role?',
      message: 'Are you sure you want to delete this Role?',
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
   * delete confirmed 
   * @param model 
   */
  async deleteConfirmed(model) {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.roleService.delete(model.role_uuid).subscribe(jsonResp => {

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
    },
    error => { },
    () => { 
      loader.dismiss(); 
    });
  }
}
