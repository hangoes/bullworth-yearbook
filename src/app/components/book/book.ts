import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CharacterService } from '../../services/character';
import { Character } from '../../models/characters';
import { BookNavigation } from '../book-navigation/book-navigation';

@Component({
  imports: [BookNavigation],
  selector: 'app-book',
  styleUrl: './book.css',
  templateUrl: './book.html',
})
export class Book implements OnInit {

    private cdr = inject(ChangeDetectorRef);
    private characterService = inject(CharacterService);
    
    readonly imageBaseUrl = 'https://bully-api-mc0q.onrender.com';
    characters: Character[] = [];

    currentPage: number = 0;
    charactersPerPage: number = 6;
    charactersPerSpread = 12;

    getLeftPage(): Character[]{
        const start = this.currentPage * this.charactersPerSpread;

        return this.characters.slice(
            start,
            start + this.charactersPerPage
        );
    }

        getRightPage(): Character[] {
    const start = this.currentPage * this.charactersPerSpread
        + this.charactersPerPage;

    return this.characters.slice(
        start,
        start + this.charactersPerPage
    );
}

   get totalPages(): number {
    return Math.ceil(
        this.characters.length / this.charactersPerSpread
    );
}

nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
        this.currentPage++;
    }
}

previousPage(): void {
    if (this.currentPage > 0) {
        this.currentPage--;
    }
}

    ngOnInit(): void {
        this.characterService.getStudents().subscribe({
            next: (data) => {
                this.characters = data.sort((a,b) =>
                    a.name.localeCompare(b.name) ||
                    a.alias.localeCompare(b.alias)
            );
                this.cdr.markForCheck();
            },
            error: (err) => {
                console.error(err);
            }
        });
    }
}
