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

  private loading: boolean = false;

  public card: StripeSource;

  private stripe_source_uuid: string;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public loadingCtrl: LoadingController,
    public alertCtrl: AlertController,
    private modalCtrl: ModalController,
    private paymentService: PaymentService
  ) {
  }

  ngOnInit() {
    //this.card = params.get('card');

    this.stripe_source_uuid = this.route.snapshot.params.get('stripe_source_uuid');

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
    this.router.navigate(['payment-view', {
      'payment_uuid': payment.payment.payment_uuid
    }]);
  }
}
