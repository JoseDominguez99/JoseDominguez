import { AfterViewInit, Component } from '@angular/core';
import { animate, createSpring, stagger, text } from 'animejs';


@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements AfterViewInit{

  ngAfterViewInit(): void {
    const {chars} = text.split('a', { words: false, chars: true});
    animate(chars,{
      y: [
        { to: '-2rem', ease: 'outExpo', duration: 600},
        { to: 0, ease: 'outBounce', duration: 800, delay: 100}
      ],
      rotate:{
        from: '-1turn', 
        delay: 0
      },
      delay: stagger(50),
      ease: 'inOutCirc',
      loopDelay: 5000,
      loop: true,
    });
  }
}
