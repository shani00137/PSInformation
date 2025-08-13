import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { CategoryMD } from '../model/mode';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  private baseUrl = environment.apiUrl; // Assuming you have an apiUrl defined in your environment file

  constructor(private http: HttpClient) { }

  // Add a new category
  addCategory(category: CategoryMD): Observable<any> {
    return this.http.post(`${this.baseUrl}/api/Categories/AddCategory`, category);
  }

  // Get all categories
  getCategoryList(): Observable<CategoryMD[]> {
    return this.http.get<CategoryMD[]>(`${this.baseUrl}/api/Categories/CategoryList`);
  }

  // Update a category
  updateCategory(category: CategoryMD): Observable<any> {
    return this.http.put(`${this.baseUrl}/api/Categories/UpdateCategory?id=${category.categoryId}`, category);
  }

  // Delete a category
  deleteCategory(categoryId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/api/Categories/DeleteCategory?id=${categoryId}`);
  }
}