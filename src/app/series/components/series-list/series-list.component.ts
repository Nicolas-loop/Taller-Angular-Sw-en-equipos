import { Component, OnInit } from '@angular/core';
import { SeriesService } from '../../services/series.service';
import { Serie } from '../../models/serie.model';

@Component({
  selector: 'app-series-list',
  templateUrl: './series-list.component.html',
  styleUrls: ['./series-list.component.scss']
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  loading = true;
  errorMsg = '';

  constructor(private seriesSrv: SeriesService) {}

  ngOnInit(): void {
    this.seriesSrv.getSeries().subscribe({
      next: data => {
        this.series = data;
        this.loading = false;
      },
      error: err => {
        this.errorMsg = 'No se pudieron cargar las series.';
        console.error(err);
        this.loading = false;
      }
    });
  }
}