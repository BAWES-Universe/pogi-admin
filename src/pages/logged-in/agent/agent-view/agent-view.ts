import { Component } from '@angular/core';
import {ToastController, AlertController, NavParams, LoadingController, IonicPage, ModalController, NavController} from 'ionic-angular';

// Models
import { Agent } from '../../../../models/agent';
import {PaymentService} from "../../../../providers/logged-in/payment.service";
import { AgentService } from '../../../../providers/logged-in/agent.service';
import { StripeSource } from '../../../../models/stripe.source';

@IonicPage({
    name: 'agent-view',
    segment: 'agent-view',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-agent-view',
  templateUrl: 'agent-view.html'
})
export class AgentViewPage {
  
  public agent: Agent;
  public cardList: StripeSource[];

  constructor(
    params: NavParams,
    public alertCtrl : AlertController,
    public _loadingCtrl: LoadingController,
    public _navCtrl : NavController,
    public paymentService: PaymentService,
    public agentService: AgentService,
    private _modalCtrl: ModalController,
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

  /**
   * Card selected
   */
  cardSelected(card){
    this._navCtrl.push('card-detail', {
      card:card
    });
  }
  
  ionViewWillEnter(){
    this.loadCardsData();
  } 

  /**
   * Load All cards saved by agent
   */
  loadCardsData(){
    this.paymentService.listAgentCard(this.agent.agent_uuid).subscribe(response => {
      this.cardList = response.json();
    });  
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
                        this.paymentService.addCredits(this.agent.agent_uuid,data.credits).subscribe(response => {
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

  /**
   * change agent status
   * @param status 
   */
  changeStatus(status : number) {
    let confirm = this.alertCtrl.create({
        title: 'Change Agent Status',
        message: 'Are you sure you want to change agent status?',
        buttons: [
          {
            text: 'Yes',
            handler: () => {
            let loader = this._loadingCtrl.create();
            loader.present();
              this.agentService.statusChange(this.agent.agent_uuid,status).subscribe(response => {
                loader.dismiss();
                if (response.operation == 'success') {
                    this.agent.status =  status;
                } else {
                  this.alertCtrl.create({
                    message: response.message,
                    buttons: ["Ok"]
                  }).present();
                }
              })
            }
          },
          {
            text: 'No',
            handler: () => {}
          }
        ]
      });
      confirm.present();
  }
}
