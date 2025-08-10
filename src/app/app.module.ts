import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { DatePipe } from './pipe/date.pipe';

@NgModule({
  declarations: [DatePipe],
  imports: [BrowserModule],
  providers: [],
  bootstrap: [],
})
export class AppModule {}
