import { Component } from '@angular/core';
import {NavController, ModalController, IonicPage, LoadingController, AlertController, ToastController} from 'ionic-angular';
// Providers
import { CandidateService } from '../../../../providers/logged-in/candidate.service';
// Models
import { Candidate } from '../../../../models/candidate';
import { CommonService } from '../../../../providers/common.service';

@IonicPage({
    name: 'candidate-list',
    segment: 'candidate-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-candidate-list',
  templateUrl: 'list.html'
})
export class CandidateListPage {

  public currentPage = 1;
  public totalPage = 0;
  public totalCandidates = 0;
  public loading:boolean = false;

  public candidates: Candidate[];

  public filterParams = {
    name: null,
    email: null,
    contact_number: null,
    gender: null,
    transportation: null,
    city_uuid: null,
    city: null
  };

  constructor(
    public navCtrl: NavController,
    private _loadingCtrl: LoadingController,
    private _toastCtrl: ToastController,
    private _alertCtrl: AlertController,
    private commonService: CommonService,
    public candidateService: CandidateService,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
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
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.totalCandidates = response.headers.get('X-Pagination-Total-Count');
      this.candidates = response.json();
    },
    error => {},
    () => {this.loading = false;}
    );
  }

  /**
   * Infinite scroll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {

    if(this.currentPage == this.totalPage)
    {
        return infiniteScroll.complete();
    }

    this.currentPage++;

    this.candidateService.list(this.currentPage, this.urlParams()).subscribe(response => {
      for(let candidate of response.json()) {
        this.candidates.push(candidate);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * Pick city to filter 
   */
  pickCity() {
    let mdl = this._modalCtrl.create('city');
    mdl.present();
    mdl.onDidDismiss(data => {
      if (data && data.city) {
        this.filterParams.city = data.city.city_name_en;
        this.filterParams.city_uuid = data.city.city_uuid;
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
      transportation: null,
      city_uuid: null,
      city: null
    };
    this.loadData(1);    
  }

  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    let url = '';
    
    if(this.filterParams.name)
      url += '&name=' + this.filterParams.name;    

    if(this.filterParams.email)
      url += '&email=' + this.filterParams.email;    

    if(this.filterParams.contact_number)
      url += '&contact_number=' + this.filterParams.contact_number;    
    
    if(this.filterParams.gender && this.filterParams.gender != 'All')
      url += '&gender=' + this.filterParams.gender;    

    if(this.filterParams.transportation)
      url += '&transportation=' + this.filterParams.transportation;    

    if(this.filterParams.city_uuid)
      url += '&city_uuid=' + this.filterParams.city_uuid;    

    return url;
  } 

  /**
   * When its selected
   */
  rowSelected(model){
    this.navCtrl.push('candidate-view', {
      'model': model,
      'candidate_uuid': model.candidate_uuid
    });
  }

  /**
   * Delete Candidate
   * @param model 
   */
  deleteCandidate(model){
  
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete Candidate?',
      message: 'Are you sure you want to delete this Candidate?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.candidateService.delete(model.candidate_uuid).subscribe(jsonResp => {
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
            },error1 => {},
                ()=> {loader.dismissAll();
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

