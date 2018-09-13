import { Component } from '@angular/core';
import { ViewController, LoadingController, AlertController, NavParams, IonicPage, ModalController } from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { ConclusionService } from '../../../../providers/logged-in/conclusion.service';
// Models
import { Conclusion } from '../../../../models/conclusion';
import { ConclusionTag } from '../../../../models/conclusion.tag';


@IonicPage({
    name: 'conclusion-form',
    segment: 'conclusion-form',
    defaultHistory: [],
    priority: 'low'
})
@Component({
    selector: 'page-conclusion-form',
    templateUrl: 'conclusion-form.html'
})
export class ConclusionFormPage {

    public model: Conclusion;
    public operation: string;

    public form: FormGroup;

    constructor(
        params: NavParams,
        private _fb: FormBuilder,
        private _viewCtrl: ViewController,
        private _modalCtrl: ModalController,
        private _loadingCtrl: LoadingController,
        private _alertCtrl: AlertController,
        public conclusionService: ConclusionService
    ) {
        // Load the passed model if available
        this.model = params.get('model');

        // Init Form
        if (!this.model.conclusion_uuid) { // Show Create Form
            this.operation = "Create";
            this.form = this._fb.group({
                title: ["", Validators.required],
                description: ["", Validators.required],
                operator: ["", Validators.required]
            });
        } else { // Show Update Form
            this.operation = "Update";
            this.form = this._fb.group({
                title: [this.model.conclusion_title, Validators.required],
                description: [this.model.conclusion_description, Validators.required],
                operator: [this.model.conclusion_operator, Validators.required]
            });
        }
    }

    /**
     * Update Model Data based on Form Input
     */
    updateModelDataFromForm() {
        this.model.conclusion_title = this.form.value.title;
        this.model.conclusion_description = this.form.value.description;
        this.model.conclusion_operator = this.form.value.operator;
    }

    /**
     * Close the page
     */
    close() {
        let data = { 'refresh': false };
        this._viewCtrl.dismiss(data);
    }

    /**
     * Remove tag from tag list 
     * @param conclusionTag 
     */
    removeTag(conclusionTag) {
        let conclusionTags = [];

        for (let a of this.model.conclusionTags) {
            if (a.tag_uuid != conclusionTag.tag_uuid) {
                conclusionTags.push(a);
            }
        }

        this.model.conclusionTags = conclusionTags;
    }

    /**
     * Open pop up modal to select tag 
     */
    pickTag() {
        let mdl = this._modalCtrl.create('tag');
        mdl.present();
        mdl.onDidDismiss(data => {
          if (data && data.tagSelected) {

            for(let tag of data.tagSelected) { 
                let model = new ConclusionTag;
                model.tag_uuid = tag.tag_uuid;
                model.tag = tag; 

                if(!this.model.conclusionTags)
                    this.model.conclusionTags = [];

                this.model.conclusionTags.push(model);
            }
          }
        });
    }

    /**
     * Save the model
     */
    save() {
        let loader = this._loadingCtrl.create();
        loader.present();

        this.updateModelDataFromForm();

        let action;
        if (!this.model.conclusion_uuid) {
            // Create
            action = this.conclusionService.create(this.model);
        } else {
            // Update
            action = this.conclusionService.update(this.model);
        }

        action.subscribe(jsonResponse => {

            // On Success
            if (jsonResponse.operation == "success") {
                // Close the page
                let data = { 'refresh': true, 'model': jsonResponse.detail };
                this._viewCtrl.dismiss(data);
            }

            // On Failure
            if (jsonResponse.operation == "error") {
                var html = '';

                for (let i in jsonResponse.message) {
                    for (let j of jsonResponse.message[i]) {
                        html += j + '<br />';
                    }
                }

                //failer text
                let prompt = this._alertCtrl.create({
                    message: html,
                    buttons: ["Ok"]
                });
                prompt.present();
            }
        },
            error=>{},
            ()=>{loader.dismissAll();}
        );
    }
}
