import { Component } from '@angular/core';
import { IonicPage, NavParams, LoadingController, AlertController, ToastController, ModalController } from 'ionic-angular';
// Models
import { DegreeGroup } from '../../../../models/degree.group';
import { Degree } from '../../../../models/degree';
// Service 
import { DegreeGroupService } from '../../../../providers/logged-in/degree.group.service';
import { DegreeService } from '../../../../providers/logged-in/degree.service';
import { CommonService } from '../../../../providers/common.service';


@IonicPage({
    name: 'degree-group-view',
    segment: 'degree-group-view/:degree_group_uuid',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-degree-group-view',
  templateUrl: 'degree-group-view.html'
})
export class DegreeGroupViewPage {

  public loading:boolean = false;
  
  public degree_group_uuid: string;

  public degree_group: DegreeGroup;

  constructor(
    params: NavParams, 
    private commonService: CommonService,
    public degreeService: DegreeService,
    public degreeGroupService: DegreeGroupService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {
    this.degree_group = params.get('model');
    this.degree_group_uuid = params.get('degree_group_uuid');

    if(!this.degree_group) 
      this.loadData();
  }

  loadData() {
    // Load list of degree
    this.loading = true;
    this.degreeGroupService.view(this.degree_group_uuid).subscribe(response => {
      this.degree_group = response;
    }, 
    error => {},
    () => {
      this.loading = false;
    });
  }

  /**
   * Open degree detail page 
   */
  rowSelected(degree) {
    let modal = this._modalCtrl.create('degree-form', {
      model: degree
    });
    // Refresh List if required
    modal.onDidDismiss(data => {
      if (data) {
        if (data.refresh) {
          this.loadData();//load first page
        }
      }
    });
    modal.present();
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
          this.loadData();//load first page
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
          this.loadData();//load first page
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
              this.loadData();//load first page
            },
                error1 => {},
                ()=>{loader.dismissAll();}
                );
          }
        },
        {
          text: 'No',
          handler: () => {
            this.loadData();//load first page
            loader.dismissAll();
          }
        }
      ]
    });
    confirm.present();
  }
}

