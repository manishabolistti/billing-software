import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormField } from '../shared/models/form-field';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FileUpload } from 'primeng/fileupload';
import { CommonModule } from '@angular/common';
import { SelectModule } from 'primeng/select';
import { Message, MessageModule } from 'primeng/message';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { DividerModule } from 'primeng/divider';
import { Avatar } from 'primeng/avatar';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { FloatLabel } from 'primeng/floatlabel';

@Component({
  selector: 'app-dynamic-form-component',
  imports: [ReactiveFormsModule, FormsModule, FileUpload, CommonModule, SelectModule,InputTextModule,
    ButtonModule,
    ToastModule,
    MessageModule,
    DividerModule,
    Avatar,
    PasswordModule,
    FloatLabel,
    CommonModule],
  templateUrl: './dynamic-form-component.html',
  styleUrl: './dynamic-form-component.scss'
})
export class DynamicFormComponent implements OnInit {
  @Input() fields: FormField[] = [];
  @Output() formSubmit = new EventEmitter<FormData>();
  imagePreviewUrls: { [key: string]: string | null } = {};



  form!: FormGroup;
  fileInputs: { [key: string]: File | null } = {};

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    const group: { [key: string]: any } = {};
    this.fields.forEach(field => {
      if (field.type !== 'file') {
        group[field.name] = ['', field.required ? Validators.required : []];
      } else {
        this.fileInputs[field.name] = null;
      }
    });
    this.form = this.fb.group(group);
  }


 onSubmit() {
  if (this.form.valid) {
    const hasFile = Object.values(this.fileInputs).some(file => file instanceof File);

    if (hasFile) {
      const formData = new FormData();

      // Append form fields
      for (const [key, value] of Object.entries(this.form.value)) {
        const appendValue = value === null || value === undefined ? '' : (typeof value === 'object' ? JSON.stringify(value) : value.toString());
        formData.append(key, appendValue);
      }

      // Append file inputs
      for (const [key, file] of Object.entries(this.fileInputs)) {
        if (file instanceof File) {
          formData.append(key, file);
        }
      }

      this.formSubmit.emit(formData); // emits FormData
    } else {
      this.formSubmit.emit(this.form.value); // emits JSON object
    }
  } else {
    this.form.markAllAsTouched();
  }
}

onFileChange(event: any, fieldName: string) {
  const file = event.files?.[0];
  if (file) {
    this.fileInputs[fieldName] = file;

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreviewUrls[fieldName] = reader.result as string;
      };
      reader.readAsDataURL(file);
    } else {
      this.imagePreviewUrls[fieldName] = null;
    }
  }
}


}

