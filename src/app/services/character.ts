import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Character } from '../models/characters';

@Injectable({
    providedIn: 'root'
})
export class CharacterService {

    private http = inject(HttpClient);
    private readonly apiUrl = 'https://bully-api-mc0q.onrender.com/api/characters';

    getStudents(): Observable<Character[]> {
        return this.http.get<Character[]>(`${this.apiUrl}?type=STUDENT`);
    }
}