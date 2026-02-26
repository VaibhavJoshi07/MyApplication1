import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { FormsModule } from '@angular/forms';     // ADD THIS
import { CommonModule } from '@angular/common';   // ADD THIS

@Component({
  selector: 'app-category',
  standalone: true,                                // Standalone must be true
  imports: [FormsModule, CommonModule],            // ADD THESE TO IMPORTS
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent implements OnInit {
  categories: any[] = [];
  newCategoryName: string = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.api.getCategories().subscribe({
      next: (res: any) => { this.categories = res; },
      error: (err) => { console.error('Error fetching categories', err); }
    });
  }

  addCategory(): void {
    if (!this.newCategoryName.trim()) {
      alert("Please enter a category name");
      return;
    }

    const payload = { categoryName: this.newCategoryName };
    this.api.saveCategory(payload).subscribe({
      next: () => {
        this.newCategoryName = ''; // Clear input
        this.loadCategories();     // Refresh list
      },
      error: (err) => { console.error('Error saving category', err); }
    });
  }
}