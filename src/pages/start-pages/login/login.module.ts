import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(LoginPage)
    ],
})
export class LoginPageModule {}