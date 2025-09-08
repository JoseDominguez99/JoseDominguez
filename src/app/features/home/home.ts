import { Component, HostListener } from '@angular/core';
import { Navbar } from '../../shared/navbar/navbar';
import { Background } from '../../shared/background/background';
import 'boxicons'

interface Items {
  name: string,
  icon: string    
}

@Component({
  selector: 'app-home',
  imports: [Navbar, Background],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home{
    skills: Items[] = [
      { name: 'Angular', icon: 'assets/angular.png'},
      { name: 'python', icon: 'assets/python.png'},
      { name: 'php', icon: 'assets/php.png'},
      { name: 'typescript', icon: 'assets/typescript.png'},
      { name: 'mongoDB', icon: 'assets/mongodb.png'},
      { name: 'javascript', icon: 'assets/javascript.png'},
    ]
  
}
