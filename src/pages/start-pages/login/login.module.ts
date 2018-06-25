import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { LoginPage } from './login';
//Module
import { CommonModule } from '../../../app/common.module';

@NgModule({
    declarations: [
        LoginPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(LoginPage)
    ],
})
export class LoginPageModule {}