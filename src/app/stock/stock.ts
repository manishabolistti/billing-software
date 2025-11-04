import { Component } from '@angular/core';
import { FormField } from '../shared/models/form-field';
import { DynamicFormComponent } from '../dynamic-form-component/dynamic-form-component';
import {  CardModule } from 'primeng/card';

@Component({
  selector: 'app-stock',
  imports: [DynamicFormComponent,CardModule],
  templateUrl: './stock.html',
  styleUrl: './stock.scss'
})
export class Stock {
  metaTypeOptions = [
    { label: 'Gold', value: 'Gold' },
    { label: 'Silver', value: 'Silver' },
    { label: 'Platinum', value: 'Platinum' }
  ];
stockFeilds: FormField[] = [
    { name: 'metalType', label: 'Metal Type', type: 'select', placeholder: 'Metal Type', options: this.metaTypeOptions, required: true },
    { name: 'name', label: 'Product', type: 'text',placeholder:'Product', required: true },
    { name: 'quantity', label: 'Quantity', type: 'number',placeholder:'Quantity', required: true },
    { name: 'pricePerUnit', label: 'Price Per Unit', type: 'number',placeholder:'Price Per Unit', required: true },
  ];

  onStockSubmit(formData: FormData) {
        console.log(formData);
        this.authService
          .login(formData)
          .pipe(take(1))
          .subscribe({
            next: (res) => {
              this.messageService.add({
                severity: 'success',
                summary: 'Success',
                detail: 'Logged in',
                life: 3000,
              });
              this.router.navigate(['/home']);
            },
            error: (err) => {
              this.messageService.add({
                severity: 'error',
                summary: 'Login Failed',
                detail: err?.error?.message || 'Unable to login',
                life: 4000,
              });
            },
          });
      }
}
