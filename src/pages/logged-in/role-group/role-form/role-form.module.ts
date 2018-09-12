import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { RoleFormPage } from './role-form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        RoleFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(RoleFormPage)
    ],
})
export class RoleFormPageModule {}