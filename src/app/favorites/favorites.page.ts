import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  IonButton,
  IonCard,
  IonCardContent,
  IonToast,
  IonBadge
} from '@ionic/angular/standalone';
import { FavoritesService, FavoriteCity } from '../services/favorites';
import { addIcons } from 'ionicons';
import { heart, trash, locationOutline, thermometer, time } from 'ionicons/icons';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss'],
  standalone: true,
  imports: [
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar, 
    CommonModule, 
    FormsModule,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
    IonButton,
    IonCard,
    IonCardContent,
    IonToast,
    IonBadge
  ]
})
export class FavoritesPage implements OnInit {
  favorites: FavoriteCity[] = [];
  toastMessage: string = '';
  isToastOpen: boolean = false;

  constructor(private favoritesService: FavoritesService) {
    addIcons({ heart, trash, locationOutline, thermometer, time });
  }

  ngOnInit() {
    // Suscribirse a cambios en favoritos
    this.favoritesService.favorites$.subscribe(favorites => {
      this.favorites = favorites;
    });
  }

  removeFavorite(city: FavoriteCity) {
    this.favoritesService.removeFromFavorites(city.name);
    this.showToast(`${city.name} eliminada de favoritos`);
  }

  clearAllFavorites() {
    this.favoritesService.clearAllFavorites();
    this.showToast('Todos los favoritos eliminados');
  }

  getTimeAgo(date: Date): string {
    const now = new Date();
    const addedDate = new Date(date);
    const diffMs = now.getTime() - addedDate.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    if (diffDays > 0) {
      return `hace ${diffDays} día${diffDays > 1 ? 's' : ''}`;
    } else if (diffHours > 0) {
      return `hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
    } else if (diffMinutes > 0) {
      return `hace ${diffMinutes} minuto${diffMinutes > 1 ? 's' : ''}`;
    } else {
      return 'recién agregada';
    }
  }

  formatTemperature(temp: number | undefined): string {
    return temp ? `${Math.round(temp)}°C` : '';
  }

  private showToast(message: string) {
    this.toastMessage = message;
    this.isToastOpen = true;
  }
}
