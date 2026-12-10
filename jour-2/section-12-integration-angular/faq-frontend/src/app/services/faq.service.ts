import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Faq } from "../models/faq.model";

@Injectable({
  providedIn: "root",
})
export class FaqService {
  private readonly apiUrl = "http://localhost:3000/api/faqs";

  constructor(private readonly http: HttpClient) {}

  // GET /api/faqs
  getAll(): Observable<Faq[]> {
    return this.http.get<Faq[]>(this.apiUrl);
  }

  // POST /api/faqs
  create(data: Omit<Faq, "id">): Observable<Faq> {
    return this.http.post<Faq>(this.apiUrl, data);
  }

  // PUT /api/faqs/:id
  update(id: number, data: Partial<Omit<Faq, "id">>): Observable<Faq> {
    return this.http.put<Faq>(`${this.apiUrl}/${id}`, data);
  }

  // DELETE /api/faqs/:id
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
