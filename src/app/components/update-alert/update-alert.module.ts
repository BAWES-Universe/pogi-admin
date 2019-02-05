import { IonicModule } from "@ionic/angular";
import { NgModule } from "@angular/core";
import { UpdateAlertComponent } from "./update-alert.component";
import { CommonModule } from "@angular/common";


@NgModule({
    declarations: [
        UpdateAlertComponent
    ],
    imports: [
        IonicModule,
        CommonModule
    ], 
    exports: [
        UpdateAlertComponent,
    ]
})
export class UpdateAlertModule { }