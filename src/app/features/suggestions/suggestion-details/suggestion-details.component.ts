import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SuggestionsService } from '../suggestions.service';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrls: ['./suggestion-details.component.css']
})
export class SuggestionDetailsComponent implements OnInit {
  suggestion?: Suggestion;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public suggestionsService: SuggestionsService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.suggestion = this.suggestionsService.getById(id);

    if (!this.suggestion) {
      this.router.navigate(['/suggestions']);
    }
  }

  like() {
    if (!this.suggestion) return;
    this.suggestionsService.like(this.suggestion.id);
  }

  toggleFav() {
    if (!this.suggestion) return;
    this.suggestionsService.toggleFavorite(this.suggestion.id);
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
