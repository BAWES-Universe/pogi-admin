import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { ForgotPasswordPage } from './forgot-password';
//Module
import { CommonModule } from '../../../app/common.module';

@NgModule({
    declarations: [
        ForgotPasswordPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(ForgotPasswordPage)
    ],
})
export class ForgotPasswordPageModule {}