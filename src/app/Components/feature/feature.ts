import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feature',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feature.html',
  styleUrl: './feature.css',
})
export class FeatureComponent {

plans = [
{
name: 'Basic',
price: '$19',
features: ['Lead Management', 'Basic Analytics', 'Email Support'],
highlight: false
},
{
name: 'Pro',
price: '$49',
features: ['Everything in Basic', 'Advanced Analytics', 'CRM Integration', 'Priority Support'],
highlight: true
},
{
name: 'Enterprise',
price: 'Custom',
features: ['All Pro Features', 'Custom Workflows', 'Dedicated Manager'],
highlight: false
}
];

stats = [
    { label: 'Active Users', target: 1200, current: 0 },
    { label: 'Companies Using Sale Mobilizer', target: 350, current: 0 },
    { label: 'Leads Managed Monthly', target: 15000, current: 0 },
    { label: '% Customer Satisfaction', target: 95, current: 0 }
  ];

  constructor() { }

  ngOnInit(): void {
    this.stats.forEach(stat => this.animateCounter(stat));
  }

  animateCounter(stat: { label: string, target: number, current: number }) {
    const speed = 200; 
    const increment = stat.target / speed;

    const update = () => {
      if (stat.current < stat.target) {
        stat.current = Math.ceil(stat.current + increment);
        setTimeout(update, 10);
      } else {
        stat.current = stat.target;
      }
    }

    update();
  }
}
