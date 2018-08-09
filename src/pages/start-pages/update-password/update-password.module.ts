import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { UpdatePasswordPage } from './update-password';
//Module
import { CommonModule } from '../../../app/common.module';

@NgModule({
    declarations: [
        UpdatePasswordPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(UpdatePasswordPage)
    ],
})
export class UpdatePasswordPageModule {}