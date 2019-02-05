import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
//models
import { StripeSource } from 'src/app/models/stripe.source';
//services
import { PaymentService } from 'src/app/services/logged-in/payment.service';


@Component({
  selector: 'app-card-detail',
  templateUrl: './card-detail.page.html',
  styleUrls: ['./card-detail.page.scss'],
})
export class CardDetailPage implements OnInit {

  public loading: boolean = false;

  public card: StripeSource;

  public stripe_source_uuid: string;

  constructor(
    public router: Router,
    public route: ActivatedRoute,
    public loadingCtrl: LoadingController,
    public alertCtrl: AlertController,
    public modalCtrl: ModalController,
    public paymentService: PaymentService
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() {
    //this.card = params.get('card');

    this.stripe_source_uuid = this.route.snapshot.paramMap.get('stripe_source_uuid');

    this.loadDetail();
  }

  loadDetail() {
    this.loading = true;

    this.paymentService.viewSource(this.stripe_source_uuid).subscribe(response => {
      this.loading = false;
      this.card = response;
    });
  }

  dismiss() {
    this.modalCtrl.dismiss();
  }

  paymentDetail(payment) {
    this.router.navigate(['payment-view', payment.payment.payment_uuid]);
  }
}
