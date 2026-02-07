import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-best-selling',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './best-selling.html',
  styleUrl: './best-selling.css'
})
export class BestSellingComponent implements OnInit, OnDestroy {
  currentIndex = 0;
  cardsPerView = 3;
  private autoSlideInterval: any;

  products = [
    {
      name: 'Stylish Cricket & Walking Light Weight Shoes',
      oldPrice: 280,
      price: 140,
      rating: 4,
      sale: true
    },
    {
      name: 'Combo Pack of 2 Sports Shoes Running Shoes',
      oldPrice: 320,
      price: 280,
      rating: 4,
      sale: false
    },
    {
      name: 'Combo Pack of 2 Sports Shoes Running Shoes',
      oldPrice: 320,
      price: 280,
      rating: 4,
      sale: false
    },
    {
      name: 'Premium Running Shoes Pro Max',
      oldPrice: 400,
      price: 320,
      rating: 5,
      sale: true
    },
    {
      name: 'Classic Casual Shoes Comfort Fit',
      oldPrice: 250,
      price: 180,
      rating: 4,
      sale: false
    },
    {
      name: 'Sports Performance Shoes',
      oldPrice: 350,
      price: 270,
      rating: 4,
      sale: true
    }
  ];

  get visibleProducts() {
    return this.products.slice(this.currentIndex, this.currentIndex + this.cardsPerView);
  }

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => {
      if (this.currentIndex + this.cardsPerView < this.products.length) {
        this.currentIndex++;
      } else {
        this.currentIndex = 0;
      }
    }, 3000);
  }

  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  nextSlide() {
    if (this.currentIndex + this.cardsPerView < this.products.length) {
      this.currentIndex++;
    } else {
      this.currentIndex = 0;
    }
    this.restartAutoSlide();
  }

  prevSlide() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else {
      this.currentIndex = this.products.length - this.cardsPerView;
    }
    this.restartAutoSlide();
  }

  restartAutoSlide() {
    this.stopAutoSlide();
    this.startAutoSlide();
  }

  pauseAutoSlide() {
    this.stopAutoSlide();
  }

  resumeAutoSlide() {
    this.startAutoSlide();
  }
}
