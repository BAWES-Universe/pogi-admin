import { Component } from '@angular/core';
import { NavController, AlertController, LoadingController,ModalController } from 'ionic-angular';
// Pages
import { StudentViewPage } from '../view/view';
import { CityPage } from '../../filter/city/city';
// Providers
import { StudentService } from '../../../../providers/logged-in/student.service';
// Models
import { Student } from '../../../../models/student';

@Component({
  selector: 'page-student-list',
  templateUrl: 'list.html'
})
export class StudentListPage {

  public currentPage = 1;
  public totalPage = 0;
  public totalStudents = 0;
  public loading:boolean = false;

  public students: Student[];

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
    public studentService: StudentService,
    private _loadingCtrl: LoadingController,
    private _modalCtrl: ModalController,
    private _alertCtrl: AlertController
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load agent list
   * @param page 
   */
  loadData(page: number) {

    this.students = [];

    // Load list of agent
    this.loading = true;
    this.studentService.list(page, this.urlParams()).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.totalStudents = response.headers.get('X-Pagination-Total-Count');
      this.students = response.json();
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

    this.studentService.list(this.currentPage, this.urlParams()).subscribe(response => {
      for(let student of response) {
        this.students.push(student);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * Pick city to filter 
   */
  pickCity() {
    let mdl = this._modalCtrl.create(CityPage);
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
    // Load Detail Page
    var modal = this._modalCtrl.create(StudentViewPage, {
      'model': model
    });

    modal.onDidDismiss(data => {
        this.loadData(this.currentPage);
    });

    modal.present();
  }
}
