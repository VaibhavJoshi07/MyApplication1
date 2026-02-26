import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // This is the base URL for your Node.js backend server
  private readonly url: string = `http://localhost:3000/api`;

  constructor(private http: HttpClient) {}

  // Get all categories
  getCategories(): Observable<any> {
    // MUST use backticks ` here, NOT single quotes '
    return this.http.get(`${this.url}/categories`);
  }

  // Save a new category
  saveCategory(data: any): Observable<any> {
    return this.http.post(`${this.url}/categories`, data);
  }

  // Get products with server-side pagination
  getProducts(page: number): Observable<any> {
    // Ensure backticks are used for template literals
    return this.http.get(`${this.url}/products?page=${page}`);
  }

  // Save a new product
  saveProduct(data: any): Observable<any> {
    return this.http.post(`${this.url}/products`, data);
  }
}