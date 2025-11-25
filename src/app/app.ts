import { Component, signal } from '@angular/core';
import { Page } from "./components/shered/page/page";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Page],
})
export class App {}
