import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { HttpErrorResponse } from "@angular/common/http";
import { Faq } from "./models/faq.model";
import { FaqService } from "./services/faq.service";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
})
export class AppComponent implements OnInit {
  faqs: Faq[] = [];
  loading = false;
  errorMessage = "";

  // État du formulaire (ajout si editingId === null, sinon modification)
  editingId: number | null = null;
  formData = {
    question: "",
    answer: "",
    rubriqueId: 1,
  };

  constructor(private readonly faqService: FaqService) {}

  ngOnInit(): void {
    this.loadFaqs();
  }

  loadFaqs(): void {
    this.loading = true;
    this.errorMessage = "";

    this.faqService.getAll().subscribe({
      next: (data) => {
        this.faqs = data;
        this.loading = false;
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = this.extractErrorMessage(err);
        this.loading = false;
      },
    });
  }

  onSubmit(): void {
    this.errorMessage = "";
    const payload = {
      question: this.formData.question.trim(),
      answer: this.formData.answer.trim(),
      rubriqueId: Number(this.formData.rubriqueId),
    };

    if (this.editingId === null) {
      // Ajout (POST /api/faqs)
      this.faqService.create(payload).subscribe({
        next: (created) => {
          this.faqs = [...this.faqs, created];
          this.resetForm();
        },
        error: (err: HttpErrorResponse) => {
          this.errorMessage = this.extractErrorMessage(err);
        },
      });
    } else {
      // Modification (PUT /api/faqs/:id)
      this.faqService.update(this.editingId, payload).subscribe({
        next: (updated) => {
          this.faqs = this.faqs.map((item) => (item.id === updated.id ? updated : item));
          this.resetForm();
        },
        error: (err: HttpErrorResponse) => {
          this.errorMessage = this.extractErrorMessage(err);
        },
      });
    }
  }

  startEdit(faq: Faq): void {
    this.editingId = faq.id;
    this.formData = {
      question: faq.question,
      answer: faq.answer,
      rubriqueId: faq.rubriqueId,
    };
  }

  cancelEdit(): void {
    this.resetForm();
  }

  deleteFaq(id: number): void {
    this.errorMessage = "";

    this.faqService.delete(id).subscribe({
      next: () => {
        this.faqs = this.faqs.filter((item) => item.id !== id);
        if (this.editingId === id) {
          this.resetForm();
        }
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = this.extractErrorMessage(err);
      },
    });
  }

  private resetForm(): void {
    this.editingId = null;
    this.formData = { question: "", answer: "", rubriqueId: 1 };
  }

  private extractErrorMessage(err: HttpErrorResponse): string {
    if (err.status === 0) {
      return "Impossible de joindre l'API Express (vérifiez le serveur sur http://localhost:3000 et CORS).";
    }
    return err.error?.message || `Erreur HTTP ${err.status}`;
  }
}
