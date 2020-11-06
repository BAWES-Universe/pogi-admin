import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController, AlertController, ModalController } from '@ionic/angular';
import { PreLoad } from 'src/app/util/preLoad';
import { environment } from 'src/environments/environment';
// services
import { CommonService } from 'src/app/services/common.service';
import { CandidateService } from 'src/app/services/logged-in/candidate.service';
import { ImageErrorService } from 'src/app/services/logged-in/image-error.service';
// models
import { Candidate } from 'src/app/models/candidate';
import { City } from 'src/app/models/city';
//pages
import { CityPage } from '../../filter/city/city.page';


@Component({
  selector: 'page-candidate-list',
  templateUrl: './candidate-list.page.html',
  styleUrls: ['./candidate-list.page.scss'],
})
@PreLoad('CandidateViewPage')
export class CandidateListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public totalCandidates = 0;
  public loading = false;

  public candidates: Candidate[];

  public filterParams = {
    name: null,
    email: null,
    contact_number: null,
    gender: null,
    city_uuid: null,
    city: null,
    deleted: null
  };

  public cloudinaryUrl = environment.cloudinaryUrl;

  constructor(
    public router: Router,
    public _toastCtrl: ToastController,
    public _alertCtrl: AlertController,
    public commonService: CommonService,
    public imageErrorService: ImageErrorService,
    public candidateService: CandidateService,
    public _modalCtrl: ModalController
  ) { }

  ngOnInit() {
    this.loadData(this.currentPage);
  }

  ionViewDidEnter() {

  }

  /**
   * load agent list
   * @param page
   */
  loadData(page: number) {

    this.candidates = [];

    // Load list of agent
    this.loading = true;

    this.candidateService.list(page, this.urlParams()).subscribe(response => {
      this.loading = false;

      this.currentPage = page;
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.totalCandidates = parseInt(response.headers.get('X-Pagination-Total-Count'));
      this.candidates = response.json();
    },
      _ => {
        this.loading = false;
      });
  }

  /**
   * Infinite scroll functionality
   * @param infiniteScroll
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.candidateService.list(this.currentPage, this.urlParams()).subscribe(response => {
      for (const candidate of response.json()) {
        this.candidates.push(candidate);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * Pick city to filter
   */
  async pickCity() {
    const mdl = await this._modalCtrl.create({
      component: CityPage,
      componentProps: {
        model: new City
      }
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      if (e.data && e.data['city']) {
        this.filterParams.city = e.data['city'].city_name_en;
        this.filterParams.city_uuid = e.data['city'].city_uuid;
      }
    });
  }

  /**
   * Reset filter
   */
  resetFilter() {
    this.filterParams = {
      name: null,
      email: null,
      contact_number: null,
      gender: null,
      city_uuid: null,
      city: null,
      deleted: null
    };
    this.loadData(1);
  }

  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    let url = '';

    if (this.filterParams.name) {
      url += '&name=' + encodeURIComponent(this.filterParams.name);
    }

    if (this.filterParams.email) {
      url += '&email=' + encodeURIComponent(this.filterParams.email);
    }

    if (this.filterParams.contact_number) {
      url += '&contact_number=' + this.filterParams.contact_number;
    }

    if (this.filterParams.gender && this.filterParams.gender != 'All') {
      url += '&gender=' + this.filterParams.gender;
    }

    if (this.filterParams.city_uuid) {
      url += '&city_uuid=' + this.filterParams.city_uuid;
    }

    if (this.filterParams.deleted) {
      url += '&deleted=' + this.filterParams.deleted;
    }

    return url;
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['candidate-view', model.candidate_uuid]);
  }

  /**
   * Delete Candidate
   * @param model
   */
  async deleteCandidate(model) {

    const confirm = await this._alertCtrl.create({
      header: 'Delete Candidate?',
      message: 'Are you sure you want to delete this Candidate?',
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
    this.loading = true;

    this.candidateService.delete(model.candidate_uuid).subscribe(jsonResp => {
      this.loading = false;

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
      }
      this.loadData(1); // load first page
    }, _ => {
      this.loading = false;
    });
  }

  /**
   * log image load error in backend
   * @param candidate
   */
  onImageLoadError(candidate) {

    this.imageErrorService.create(
      candidate.candidate_uuid,
      candidate.profile_photo,
      'candidate'
    );

    candidate.profile_photo = null;
  }
}


