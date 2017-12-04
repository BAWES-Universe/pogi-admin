import { Component } from '@angular/core';
import { NavController, AlertController, LoadingController,ModalController } from 'ionic-angular';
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
  public totalPage = 0;
  public totalStudents = 0;

  public students: Student[];

  private synchLoader = null;//loader for synchronization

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
    // Load list of agent
    let loader = this._loadingCtrl.create();
    loader.present();
    this.studentService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.totalStudents = response.headers.get('X-Pagination-Total-Count');
      this.students = response.json();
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

    if(this.currentPage == this.totalPage)
    {
        return infiniteScroll.complete();
    }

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

  /**
   * Synch job with algolia 
   * @param offset 
   */
  synch(offset = 0) {
    
    let limit = 100;//update this based on server performance and no of jobs 
   
    if(!this.synchLoader)
    {
      this.synchLoader = this._loadingCtrl.create({
        'content': 'Progress: ' + offset + '/' + this.totalStudents + ' Synchronized'
      });
      this.synchLoader.present();
    }    

    //call job service to synch 

    this.studentService.synch(offset, limit).subscribe(result => {

      offset += limit;

      //if more jobs there to synch call function recursively and update loading message 

      if(result.operation == 'success' && offset < this.totalStudents) {
        this.synchLoader.setContent('Progress: ' + offset + '/' + this.totalStudents + ' Synchronized');
        this.synch(offset);
      }
  
      //all job synched 

      if(offset >= this.totalStudents)
      {
        this.synchLoader.dismiss();
        this.synchLoader = null;

        let alert = this._alertCtrl.create({
          title: 'Success',
          subTitle: this.totalStudents + ' Students got synchronized',
          buttons: ['Okay']
        });
        alert.present();        
      }
    });
  }
}
