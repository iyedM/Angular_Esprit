import { Component } from '@angular/core';
import { SuggestionsService } from '../suggestions.service';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestions-list',
  templateUrl: './suggestions-list.component.html',
  styleUrls: ['./suggestions-list.component.css']
})
export class SuggestionsListComponent {
  searchText = '';

  constructor(public suggestionsService: SuggestionsService) {}

  get suggestions(): Suggestion[] {
    const all = this.suggestionsService.getAll();
    const t = this.searchText.trim().toLowerCase();
    if (!t) return all;

    return all.filter(s =>
      s.title.toLowerCase().includes(t) ||
      s.category.toLowerCase().includes(t)
    );
  }

  like(s: Suggestion) {
    this.suggestionsService.like(s.id);
  }

  toggleFav(s: Suggestion) {
    this.suggestionsService.toggleFavorite(s.id);
  }

  badgeClass(status: string): string {
    if (status === 'acceptee') return 'bg-success';
    if (status === 'refusee') return 'bg-danger';
    return 'bg-warning text-dark';
  }

  statusLabel(status: string): string {
    if (status === 'acceptee') return 'ACCEPTEE';
    if (status === 'refusee') return 'REFUSEE';
    return 'EN ATTENTE';
  }
}
