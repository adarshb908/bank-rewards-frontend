import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
    currentUser = {
        name: 'John Smith',
        role: 'CES User',
        avatar: '👨‍💼'
    };

    stats = [
        {
            title: 'Total Customers',
            value: '2,847',
            change: '+12%',
            isPositive: true,
            icon: '👥',
            color: 'blue'
        },
        {
            title: 'Active Cards',
            value: '5,234',
            change: '+8%',
            isPositive: true,
            icon: '💳',
            color: 'purple'
        },
        {
            title: 'Transactions Today',
            value: '1,456',
            change: '+23%',
            isPositive: true,
            icon: '📊',
            color: 'green'
        },
        {
            title: 'Points Redeemed',
            value: '₹4.2L',
            change: '-5%',
            isPositive: false,
            icon: '🎁',
            color: 'gold'
        }
    ];

    recentActivities = [
        { action: 'New customer added', customer: 'Priya Sharma', time: '5 min ago', icon: '👤' },
        { action: 'Credit card linked', customer: 'Rahul Verma', time: '12 min ago', icon: '💳' },
        { action: 'Rewards processed', customer: 'Anita Singh', time: '25 min ago', icon: '🎁' },
        { action: 'Transaction generated', customer: 'Vikram Patel', time: '1 hour ago', icon: '📊' },
        { action: 'Points redeemed', customer: 'Meera Iyer', time: '2 hours ago', icon: '🛒' }
    ];

    quickActions = [
        { title: 'Add Customer', icon: '➕', route: '/customers/create', color: 'blue' },
        { title: 'View Customers', icon: '👥', route: '/customers', color: 'purple' },
        { title: 'Process Rewards', icon: '🎁', route: '/rewards', color: 'green' },
        { title: 'View Catalog', icon: '🛍️', route: '/catalog', color: 'gold' }
    ];

    menuItems = [
        { title: 'Dashboard', icon: '📊', route: '/dashboard', active: true },
        { title: 'Customers', icon: '👥', route: '/customers', active: false },
        { title: 'Credit Cards', icon: '💳', route: '/cards', active: false },
        { title: 'Transactions', icon: '📈', route: '/transactions', active: false },
        { title: 'Rewards', icon: '🎁', route: '/rewards', active: false },
        { title: 'Catalog', icon: '🛍️', route: '/catalog', active: false },
        { title: 'CES Users', icon: '👨‍💼', route: '/ces-users', active: false }
    ];

    ngOnInit(): void {
        // Load dashboard data
    }

    logout(): void {
        // Handle logout
        window.location.href = '/login';
    }
}
