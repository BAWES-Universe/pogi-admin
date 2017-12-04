import { Component } from '@angular/core';
import { ToastController , AlertController, NavParams} from 'ionic-angular';

// Models
import { Agent } from '../../../../models/agent';
import {PaymentService} from "../../../../providers/logged-in/payment.service";

@Component({
  selector: 'page-agent-view',
  templateUrl: 'agent-view.html'
})
export class AgentViewPage {
  
  public agent: Agent;

  constructor(
    params: NavParams,
    public alertCtrl : AlertController,
    public paymentService: PaymentService,
    public toastCtrl: ToastController
  ) {
    this.agent = params.get('model');
  }
  
  /**
   * Employer selected
   */
  rowSelected(model){
    // Load Detail Page
    //this.navCtrl.push(AgentViewPage, {
    //  'model': model
    //});
  }

  addCredits() {
      let alert = this.alertCtrl.create({
          title: 'Add Credits',
          inputs: [
              {
                  name: 'credits',
                  placeholder: 'Credits'
              },
          ],
          buttons: [
              {
                  text: 'Cancel',
                  role: 'cancel',
                  handler: data => {
                      console.log('Cancel clicked');
                  }
              },
              {
                  text: 'add',
                  handler: data => {
                    if (data.credits) {
                        this.paymentService.addCredits(this.agent.agent_id,data.credits).subscribe(response => {
                          if (response.operation == 'success') {
                            this.agent = response.model;
                          }
                          this.toastCtrl.create({
                              message: response.message,
                              duration: 3000
                          }).present();
                        });
                    } else {
                      return false;
                    }
                  }
              }
          ]
      });
      alert.present();
  }
}
