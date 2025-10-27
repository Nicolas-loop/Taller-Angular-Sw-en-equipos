import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { SeriesListComponent } from './components/series-list/series-list.component';
import { SeriesService } from './services/series.service';

@NgModule({
  declarations: [SeriesListComponent],
  imports: [
    CommonModule,
    HttpClientModule          
  ],
  providers: [SeriesService],
  exports: [SeriesListComponent]   
})
export class SeriesModule {}