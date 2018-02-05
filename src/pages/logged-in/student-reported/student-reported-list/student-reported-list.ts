import { Component } from '@angular/core';
import { ToastController, NavController } from 'ionic-angular';
// Providers
import { StudentService } from '../../../../providers/logged-in/student.service';
// Models
import { StudentReported } from '../../../../models/student.reported';
// Pages
import { StudentReportedViewPage } from '../student-reported-view/student-reported-view';

@Component({
  selector: 'page-student-reported-list',
  templateUrl: 'student-reported-list.html'
})
export class StudentReportedListPage {

  public currentPage = 1;
  public totalPage = 0;
  public total = 0;
  public loading:boolean = false;

  public studentReportedListData: StudentReported[];

  constructor(
    public navCtrl: NavController,
    public toastCtrl: ToastController,
    public studentService: StudentService
  ) {}

  ionViewDidLoad() {
    this.loadData();
  }

  /**
   * load agent list
   */
  loadData() {

    this.currentPage = 1;
    this.studentReportedListData = [];

    // Load list of agent
    this.loading = true;
    this.studentService.listReported(this.currentPage).subscribe(response => {
      this.loading = false; 
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.total = response.headers.get('X-Pagination-Total-Count');
      this.studentReportedListData = response.json();
    },
    () => {
      this.loading = false;
    });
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

    this.studentService.listReported(this.currentPage).subscribe(response => {
      for(let student of response) {
        this.studentReportedListData.push(student);
      }
      infiniteScroll.complete();
    });
  }

  
  /**
   * Unblock student reported by agent 
   * @param studentReported 
   */
  unblock(studentReported: StudentReported) {
    this.studentService.unblock(studentReported.student).subscribe(result => {
      if(result.operation == 'success') {
        let toast = this.toastCtrl.create({
          message: result.message,
          duration: 3000
        });
        toast.present();

        this.loadData();        
      }
    }); 
  }

  /**
   * Block student reported by agent 
   * @param studentReported 
   */
  block(studentReported: StudentReported) {
    this.studentService.block(studentReported.student).subscribe(result => {
      if(result.operation == 'success') {
        let toast = this.toastCtrl.create({
          message: result.message,
          duration: 3000
        });
        toast.present();

        this.loadData();        
      }
    }); 
  }
  
  /**
   * When its selected
   */
  rowSelected(model){
    this.navCtrl.push(StudentReportedViewPage, { 'model': model })
  }
}
