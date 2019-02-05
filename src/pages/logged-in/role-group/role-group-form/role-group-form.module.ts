import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { RoleGroupFormPage } from './role-group-form';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        RoleGroupFormPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(RoleGroupFormPage)
    ],
})
export class RoleGroupFormPageModule {}