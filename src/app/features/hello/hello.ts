import { AfterViewInit, Component, output } from '@angular/core';
import { animate, createSpring } from 'animejs';
import { gsap } from 'gsap';
import { Router } from '@angular/router';

@Component({
  selector: 'hello',
  imports: [],
  templateUrl: './hello.html',
  styleUrl: './hello.css'
})
export class Hello implements AfterViewInit {
  exit = false;
  constructor(private router: Router){}

  ngOnInit() {
  console.log('HelloComponent cargado');
  }
  ngAfterViewInit(): void {
    document.addEventListener("mousemove", evt => {
      let mouseX = evt.clientX;
      let mouseY = evt.clientY;

      const maxX = window.innerWidth;
      const maxY = window.innerHeight;

      // Evitar que los shapes se salgan
      mouseX = Math.min(mouseX, maxX);
      mouseY = Math.min(mouseY, maxY);

      gsap.set(".cursor", {
        x: mouseX,
        y: mouseY
      });

      gsap.to(".shape", {
        x: mouseX,
        y: mouseY,
        stagger: -0.1
      });
    });
    animate('.title', {
      scale: [
        { to: 1, ease: 'inOut(10)', duration: 200 },
        { to: 1.4, ease: createSpring({ stiffness: 300 }) }
      ]
    });
    animate('.arrow',{
      x:{
        to: '2rem',
        ease: 'outElastic'
      },
      loop: true,
      loopDelay: 100
    });
  }
  goHome(){
    console.log('Botón clickeado');
    this.exit = true;
    setTimeout(() => {
      console.log('NAvegando a home');
      this.router.navigate(['/home'])    
    }, 600)
  }


}
