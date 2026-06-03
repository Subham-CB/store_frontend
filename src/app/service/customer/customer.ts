import { Injectable } from '@angular/core';
import { baseUrl } from '../../models/const';

@Injectable({
  providedIn: 'root',
})
export class Customer {
  private apiUrl: string =  baseUrl + 'customer';
}
