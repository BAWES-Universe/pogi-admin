import { LoadingModalComponent } from "./loading-modal.component";
import { IonicModule } from "@ionic/angular";
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";


@NgModule({
  declarations: [
    LoadingModalComponent
  ],
  imports: [
    CommonModule,
    IonicModule
  ],
  exports: [
    LoadingModalComponent,
  ]
})
export class LoadingModalModule { }