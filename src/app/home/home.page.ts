import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonItem, 
  IonLabel, 
  IonInput, 
  IonButton, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent,
  IonSpinner,
  IonIcon,
  IonToast
} from '@ionic/angular/standalone';
import { WeatherService, WeatherData } from '../services/weather.service';
import { FavoritesService, FavoriteCity } from '../services/favorites';
import { addIcons } from 'ionicons';
import { search, thermometer, water, location, heart, heartOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonItem, 
    IonLabel, 
    IonInput, 
    IonButton, 
    IonCard, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardContent,
    IonSpinner,
    IonIcon,
    IonToast,
    FormsModule
  ],
})
export class HomePage {
  city: string = '';
  weatherData: WeatherData | null = null;
  loading: boolean = false;
  error: string | null = null;
  toastMessage: string = '';
  isToastOpen: boolean = false;

  constructor(
    private weatherService: WeatherService,
    private favoritesService: FavoritesService
  ) {
    addIcons({ search, thermometer, water, location, heart, heartOutline });
  }

  searchWeather() {
    if (!this.city.trim()) {
      this.error = 'Por favor ingresa el nombre de una ciudad';
      return;
    }

    this.loading = true;
    this.error = null;
    this.weatherData = null;

    this.weatherService.getWeatherByCity(this.city).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        console.error('Error en la API:', err);
        if (err.status === 404) {
          this.error = 'Ciudad no encontrada. Por favor verifica el nombre e intenta nuevamente.';
        } else if (err.status === 401) {
          this.error = 'API Key inválida o expirada. Por favor configura una API key válida en environment.ts o espera hasta 2 horas si es nueva.';
        } else if (err.status === 429) {
          this.error = 'Límite de peticiones excedido. Intenta nuevamente en unos minutos.';
        } else {
          this.error = `Error al obtener los datos del clima (${err.status}). Intenta nuevamente.`;
        }
      }
    });
  }

  addToFavorites() {
    if (!this.weatherData) return;

    const favoriteCity: FavoriteCity = {
      name: this.weatherData.name,
      country: this.weatherData.sys.country,
      temp: this.weatherData.main.temp,
      description: this.weatherData.weather[0].description,
      addedAt: new Date()
    };

    const added = this.favoritesService.addToFavorites(favoriteCity);
    
    if (added) {
      this.showToast(`${this.weatherData.name} agregada a favoritos`);
    } else {
      this.showToast(`${this.weatherData.name} ya está en favoritos`);
    }
  }

  removeFromFavorites() {
    if (!this.weatherData) return;

    this.favoritesService.removeFromFavorites(this.weatherData.name);
    this.showToast(`${this.weatherData.name} eliminada de favoritos`);
  }

  isFavorite(): boolean {
    if (!this.weatherData) return false;
    return this.favoritesService.isFavorite(this.weatherData.name);
  }

  private showToast(message: string) {
    this.toastMessage = message;
    this.isToastOpen = true;
  }

  getWeatherIconUrl(icon: string): string {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  }

  formatTemperature(temp: number): string {
    return Math.round(temp).toString();
  }
}
