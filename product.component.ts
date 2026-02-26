import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { FormsModule } from '@angular/forms'; // 1. Import FormsModule
import { CommonModule } from '@angular/common'; // 2. Import CommonModule for *ngFor

@Component({
  selector: 'app-product',
  standalone: true, // This confirms it is a standalone component
  imports: [FormsModule, CommonModule], // 3. Add them here
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit {
  // ... keep your existing logic here ...
  products: any[] = [];
  categories: any[] = [];
  page = 1;
  totalPages = 0;
  newProd = { productName: '', categoryId: null };

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getCategories().subscribe((res: any) => this.categories = res);
    this.loadProducts();
  }

  loadProducts() {
    this.api.getProducts(this.page).subscribe((res: any) => {
      this.products = res.data;
      this.totalPages = res.totalPages;
    });
  }

  submit() {
    this.api.saveProduct(this.newProd).subscribe(() => {
      this.newProd = { productName: '', categoryId: null };
      this.loadProducts();
    });
  }
}