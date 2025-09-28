import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TreeStructure } from './tree-structure/tree-structure';

@Component({
  selector: 'app-root',
  imports: [ TreeStructure],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public tree ={
    "a":["b","c"],
    "b":["d","e"],
    "c":["f","g"],
    "e":["h","i"],
    "f":["j","k"]
  }
  public Key=Object.keys(this.tree)[0];
}
