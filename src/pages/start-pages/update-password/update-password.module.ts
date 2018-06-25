import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(UpdatePasswordPage)
    ],
})
export class UpdatePasswordPageModule {}