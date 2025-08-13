import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { HttpService } from 'src/app/services/httpservice';
import { CategoryMD } from 'src/app/model/mode';
import { HttpClientModule } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr, ToastrService } from 'ngx-toastr';



@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,HttpClientModule],
    providers: [
      HttpService ,
    ],
  templateUrl: './category.html',
  styleUrls: ['./category.scss']
})
export class Category {
  categories: CategoryMD[] = [];
  categoryForm: FormGroup;
  isEditMode = false;
  currentCategoryId: number | null = null;

  constructor(
    private httpService: HttpService,
    private fb: FormBuilder,
    private modalService: NgbModal,private toastr: ToastrService
  ) {
    this.categoryForm = this.fb.group({
      description: ['', Validators.required],
      categoryId: [null], // Optional, for edit mode

    });
  }

  ngOnInit(): void {
    this.loadCategories();
  
  }

  loadCategories(): void {
    this.httpService.getCategoryList().subscribe({
      next: (data) => this.categories = data,
      error: (err) => console.error('Error loading categories', err)
    });
  }

  openModal(content: any, category?: CategoryMD): void {
    this.isEditMode = !!category;
    this.currentCategoryId = category?.categoryId || null;
    
    this.categoryForm.reset();
    if (category) {
      this.categoryForm.patchValue(category);
    }

    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' });
  }

  onSubmit(): void {
    if (this.categoryForm.invalid) return;

    const categoryData = this.categoryForm.value;
    debugger;
    if (this.isEditMode && this.currentCategoryId) {
      categoryData.categoryId = this.currentCategoryId;
      this.httpService.updateCategory(categoryData).subscribe({
        next: () => {
          this.loadCategories();
          this.modalService.dismissAll();
            this.toastr.success('Saved', 'Response');
        },
        error: (err) => console.error('Error updating category', err)
      });
    } else {
      categoryData.categoryId=0;
      this.httpService.addCategory(categoryData).subscribe({
        next: () => {
          this.loadCategories();
          this.modalService.dismissAll();
            this.toastr.success('Saved', 'Response');
        },
        error: (err) => console.error('Error adding category', err)
      });
    }
  }

  deleteCategory(id: number): void {
    if (confirm('Are you sure you want to delete this category?')) {
      this.httpService.deleteCategory(id).subscribe({
        next: () => this.loadCategories(),
        
        error: (err) => console.error('Error deleting category', err)
      });
        this.toastr.success('Deleted', 'Response');
    }
  }
}