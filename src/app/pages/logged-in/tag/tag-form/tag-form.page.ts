import { Component, OnInit, Input } from '@angular/core';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CommonService } from 'src/app/services/common.service';
import { TagService } from 'src/app/services/logged-in/tag.service';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
import { Tag } from 'src/app/models/tag';

@Component({
  selector: 'app-tag-form',
  templateUrl: './tag-form.page.html',
  styleUrls: ['./tag-form.page.scss'],
})
export class TagFormPage implements OnInit {

  @Input() tag_uuid: string;

  @Input() model: Tag;

  public operation: string;
  public suggestedTag: string = '';

  public form: FormGroup;

  private loading: boolean = false; 

  constructor(
    private route: ActivatedRoute,
    private commonService: CommonService,
    public tagService: TagService,
    private _fb: FormBuilder,
    private _modalCtrl: ModalController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() { 
    //this.model = params.get('model');
    //this.suggestedTag = params.get('text');

    this.tag_uuid = this.route.snapshot.params.tag_uuid; 

    if(!this.model && this.tag_uuid) {//edit form 
      this.loadData(); 
    } else { //create form 
      this._initForm();
    }
  }

  /**
   * Load data 
   */
  loadData() {
    this.loading = true; 

    this.tagService.view(this.tag_uuid).subscribe(response => {
      this.loading = false; 

      this.model = response; 

      this._initForm(); 
    })
  }

  _initForm() {
    // Init Form
    if (this.model && this.model.tag_uuid) { // Show Create Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.tag_name_en, Validators.required],
        description: [this.model.tag_description, Validators.required]
      });
    } else {
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: [this.suggestedTag, Validators.required],
        description: [this.suggestedTag, Validators.required],
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.tag_name_en = this.form.value.name_en;
    this.model.tag_description = this.form.value.description;
  }

  /**
   * Close the page
   */
  close() {
    let data = { 'refresh': false };
    this._modalCtrl.dismiss(data);
  }

  /**
   * Save the model
   */
  async save() {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.updateModelDataFromForm();

    let action;
    if (!this.model.tag_uuid) {
      // Create
      action = this.tagService.create(this.model);
    } else {
      // Update
      action = this.tagService.update(this.model);
    }

    action.subscribe(jsonResponse => {
      loader.dismiss();

      // On Success
      if (jsonResponse.operation == "success") {
        // Close the page
        let data = { 'refresh': true, 'model': jsonResponse.detail };
        this._modalCtrl.dismiss(data);
      }

      // On Failure
      if (jsonResponse.operation == "error") {

        this._alertCtrl.create({
          message: this.commonService.errorMessage(jsonResponse.message),
          buttons: ["Ok"]
        }).then(prompt => prompt.present());
      }
    });
  }
}
