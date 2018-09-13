import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { RoleGroupViewPage } from './role-group-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        RoleGroupViewPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(RoleGroupViewPage)
    ],
})
export class RoleGroupViewPageModule {}