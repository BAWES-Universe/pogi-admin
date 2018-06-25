import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(ForgotPasswordPage)
    ],
})
export class ForgotPasswordPageModule {}