import { Component } from '@angular/core';
import { NavController, LoadingController,ModalController } from 'ionic-angular';
// Pages
import { StudentViewPage } from '../view/view';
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

  public students: Student[];

  constructor(
    public navCtrl: NavController,
    public studentService: StudentService,
    private _loadingCtrl: LoadingController,
    private _modalCtrl: ModalController,
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load agent list
   * @param page 
   */
  loadData(page: number) {
    // Load list of agent
    let loader = this._loadingCtrl.create();
    loader.present();
    this.studentService.list(page).subscribe(response => {
      this.currentPage = page;
      this.students = response;
    },
    error => {},
    () => {loader.dismiss();}
    );
  }

  /**
   * Infinite scroll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {    
    this.currentPage++;

    this.studentService.list(this.currentPage).subscribe(response => {
      for(let student of response) {
        this.students.push(student);
      }
      infiniteScroll.complete();
    });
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
