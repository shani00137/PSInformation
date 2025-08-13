import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class AccountService {
  public serverName=environment.apiUrl ;
  constructor(private http: HttpClient,) {

   }
 
  Login(details:any):Observable<any> {
    return this.http.post(this.serverName+'/api/Auth/login',details);
  }
  registerUser(details:any):Observable<any> {
    return this.http.post(this.serverName+'/api/Auth/register',details);
  }

 
  
}
