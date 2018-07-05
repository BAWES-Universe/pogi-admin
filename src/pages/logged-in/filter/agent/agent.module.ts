import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { AgentPage } from './agent';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        AgentPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(AgentPage)
    ],
})
export class AgentPageModule {}