import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController, AlertController, ToastController, ModalController } from '@ionic/angular';
//services
import { CommonService } from 'src/app/services/common.service';
import { DegreeService } from 'src/app/services/logged-in/degree.service';
import { DegreeGroupService } from 'src/app/services/logged-in/degree.group.service';
//models
import { DegreeGroup } from 'src/app/models/degree.group';
import { Degree } from 'src/app/models/degree';
//pages
import { DegreeFormPage } from '../degree-form/degree-form.page';


@Component({
  selector: 'page-degree-group-view',
  templateUrl: './degree-group-view.page.html',
  styleUrls: ['./degree-group-view.page.scss'],
})
export class DegreeGroupViewPage implements OnInit {

  public loading: boolean = false;

  public degree_group_uuid: string;

  public degree_group: DegreeGroup;

  constructor(
    public route: ActivatedRoute,
    public commonService: CommonService,
    public degreeService: DegreeService,
    public degreeGroupService: DegreeGroupService,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() { 
    //this.degree_group = this.route.snapshot.paramMap.get('model');
    this.degree_group_uuid = this.route.snapshot.paramMap.get('degree_group_uuid');

    this.loadData();
  }

  loadData() {
    // Load list of degree
    this.loading = true;
    this.degreeGroupService.view(this.degree_group_uuid).subscribe(response => {
      this.degree_group = response;
    },
      error => { },
      () => {
        this.loading = false;
      });
  }

  /**
   * Open degree detail page 
   */
  async rowSelected(degree) {
    let modal = await this._modalCtrl.create({
      component: DegreeFormPage,
      componentProps: {
        model: degree,
        degree_uuid: degree.degree_uuid
      }
    });
    // Refresh List if required
    modal.onDidDismiss().then(e => {
      if (e.data && e.data.refresh) {
        this.loadData();//load first page
      }
    });
    modal.present();
  }

  /**
   * Loads the create page
   */
  async create() {
    let model = new Degree;
    model.degree_group_uuid = this.degree_group_uuid;
    
    let modal = await this._modalCtrl.create({
      component: DegreeFormPage,
      componentProps: {
        model: model
      }
    });
    modal.onDidDismiss().then(e => {
      if (e.data && e.data.refresh) {
        this.loadData();//load first page
      }
    });
    modal.present();
  }

  /**
   * Edit degree 
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: DegreeFormPage,
      componentProps: {
        model: model,
        degree_uuid: model.degree_uuid
      }
    });
    // Refresh List if required
    modal.onDidDismiss().then(e => {
      if (e.data && e.data.refresh) {
        this.loadData();//load first page
      }
    });
    modal.present();
  }

  /**
   * Delete degree
   * @param model 
   */
  async delete(model) {
   
    let confirm = await this._alertCtrl.create({
      header: 'Delete Degree?',
      message: 'Are you sure you want to delete this Degree?',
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
   * on delete confirmed 
   * @param model 
   */
  async deleteConfirmed(model) {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.degreeService.delete(model.degree_uuid).subscribe(jsonResp => {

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

        this.loadData();//load first page
      }
    },
    error => { },
    () => { 
      loader.dismiss(); }
    );
  }
}

