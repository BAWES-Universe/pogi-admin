import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-question-gender',
  templateUrl: './question-gender.page.html',
  styleUrls: ['./question-gender.page.scss'],
})
export class QuestionGenderPage implements OnInit {

  constructor(
    private modalCtrl: ModalController
  ) {
  }

  ngOnInit() {
  }

  /**
  *
  * @param id
  * @param gender
  */
  rowSelected(id, gender) {
    let data = { 'id': id, 'gender_title': gender };
    this.modalCtrl.dismiss(data);
  }

  /**
  * close the model
  */
  dismiss() {
    let data = {};
    this.modalCtrl.dismiss(data);
  }
}