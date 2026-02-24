import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionsService } from '../suggestions.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent {
  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  model = {
    title: '',
    description: '',
    category: '',
    date: this.getTodayAsInputDate(),
    status: 'en attente'
  };

  constructor(
    private suggestionsService: SuggestionsService,
    private router: Router
  ) {}

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    const newSuggestion: Omit<Suggestion, 'id'> = {
      title: this.model.title.trim(),
      description: this.model.description.trim(),
      category: this.model.category,
      date: new Date(),
      status: this.model.status,
      likes: 0,
      isFavorite: false
    };

    this.suggestionsService.add(newSuggestion);
    this.router.navigate(['/suggestions']);
  }

  private getTodayAsInputDate(): string {
    return new Date().toISOString().split('T')[0];
  }
}
