import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
    features = [
        {
            icon: '👥',
            title: 'Customer Management',
            description: 'Create, search, and manage customer profiles with automatic type classification based on tenure.'
        },
        {
            icon: '💳',
            title: 'Credit Card Management',
            description: 'Add multiple credit cards per customer with unique card number validation and tracking.'
        },
        {
            icon: '📊',
            title: 'Transaction Processing',
            description: 'Generate and process 50 random transactions per card with amounts ranging ₹500 to ₹50,000.'
        },
        {
            icon: '🎁',
            title: 'Reward Points',
            description: 'Calculate rewards automatically - 5% for Regular and 10% for Premium customers.'
        },
        {
            icon: '🛒',
            title: 'Reward Catalog',
            description: 'Browse 6 categories of rewards including gift cards, travel, electronics, and more.'
        },
        {
            icon: '📜',
            title: 'Redemption History',
            description: 'Track all reward redemptions with complete cart-based redemption system.'
        }
    ];

    stats = [
        { value: '50K+', label: 'Active Customers' },
        { value: '₹2.5Cr', label: 'Transactions Processed' },
        { value: '1M+', label: 'Rewards Redeemed' },
        { value: '99.9%', label: 'System Uptime' }
    ];

    rewardCategories = [
        { name: 'Gift Cards', icon: '🎴', count: 6 },
        { name: 'Travel & Holidays', icon: '✈️', count: 5 },
        { name: 'Shopping & Electronics', icon: '🛍️', count: 5 },
        { name: 'Dining & Lifestyle', icon: '🍽️', count: 4 },
        { name: 'Health & Fitness', icon: '💪', count: 4 },
        { name: 'Learning & Subscriptions', icon: '📚', count: 4 }
    ];

    ngOnInit(): void {
        // Initialize any animations or data
    }
}
