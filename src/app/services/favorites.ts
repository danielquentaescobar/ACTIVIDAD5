import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface FavoriteCity {
  name: string;
  country: string;
  temp?: number;
  description?: string;
  addedAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private favoritesKey = 'favoriteCities';
  private favoritesSubject = new BehaviorSubject<FavoriteCity[]>([]);
  public favorites$ = this.favoritesSubject.asObservable();

  constructor() {
    this.loadFavorites();
  }

  private loadFavorites() {
    const saved = localStorage.getItem(this.favoritesKey);
    const favorites = saved ? JSON.parse(saved) : [];
    this.favoritesSubject.next(favorites);
  }

  private saveFavorites(favorites: FavoriteCity[]) {
    localStorage.setItem(this.favoritesKey, JSON.stringify(favorites));
    this.favoritesSubject.next(favorites);
  }

  addToFavorites(city: FavoriteCity): boolean {
    const currentFavorites = this.favoritesSubject.value;
    
    // Verificar si ya existe
    const exists = currentFavorites.some(fav => 
      fav.name.toLowerCase() === city.name.toLowerCase()
    );

    if (exists) {
      return false; // Ya existe
    }

    const newFavorites = [...currentFavorites, { ...city, addedAt: new Date() }];
    this.saveFavorites(newFavorites);
    return true; // Agregado exitosamente
  }

  removeFromFavorites(cityName: string) {
    const currentFavorites = this.favoritesSubject.value;
    const newFavorites = currentFavorites.filter(fav => 
      fav.name.toLowerCase() !== cityName.toLowerCase()
    );
    this.saveFavorites(newFavorites);
  }

  isFavorite(cityName: string): boolean {
    const currentFavorites = this.favoritesSubject.value;
    return currentFavorites.some(fav => 
      fav.name.toLowerCase() === cityName.toLowerCase()
    );
  }

  getFavorites(): FavoriteCity[] {
    return this.favoritesSubject.value;
  }

  clearAllFavorites() {
    this.saveFavorites([]);
  }
}
