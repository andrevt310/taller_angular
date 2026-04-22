import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';

@Component({
  selector: 'app-serie-list',
  templateUrl: './serie-list.html',
  styleUrl: './serie-list.css',
  standalone: false
})
export class SerieListComponent implements OnInit {
  series: Array<Serie> = [];
  averageSeasons: number = 0;
  
  
  selectedSerie!: Serie;
  selected: boolean = false;

  constructor(
    private serieService: SerieService, 
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.getSeries();
  }

  getSeries(): void {
    this.serieService.getSeries().subscribe((series) => {
      this.series = series;
      this.calculateAverage(this.series);
      this.cdr.detectChanges();
    });
  }

  calculateAverage(series: Array<Serie>): void {
    let total = 0;
    series.forEach((s) => total += s.seasons);
    this.averageSeasons = total / series.length;
  }

  
  onSelected(serie: Serie): void {
    this.selected = true;
    this.selectedSerie = serie;
  }
}