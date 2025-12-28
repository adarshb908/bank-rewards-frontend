import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface RewardItem {
    id: number;
    name: string;
    points: number;
    category: string;
    image: string;
    description: string;
}

interface CartItem extends RewardItem {
    quantity: number;
}

@Component({
    selector: 'app-catalog',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './catalog.component.html',
    styleUrl: './catalog.component.scss'
})
export class CatalogComponent implements OnInit {
    categories = [
        { id: 'gift-cards', name: 'Gift Cards', icon: '🎴', count: 6 },
        { id: 'travel', name: 'Travel & Holidays', icon: '✈️', count: 5 },
        { id: 'shopping', name: 'Shopping & Electronics', icon: '🛍️', count: 5 },
        { id: 'dining', name: 'Dining & Lifestyle', icon: '🍽️', count: 4 },
        { id: 'health', name: 'Health & Fitness', icon: '💪', count: 4 },
        { id: 'learning', name: 'Learning & Subscriptions', icon: '📚', count: 4 }
    ];

    allItems: RewardItem[] = [
        // Gift Cards
        { id: 1, name: 'Google Play Gift Card', points: 5000, category: 'gift-cards', image: '🎮', description: 'Gift card for Google Play Store' },
        { id: 2, name: 'Apple Gift Card', points: 6000, category: 'gift-cards', image: '🍎', description: 'Gift card for Apple App Store' },
        { id: 3, name: 'Amazon Gift Card', points: 4500, category: 'gift-cards', image: '📦', description: 'Gift card for Amazon.in' },
        { id: 4, name: 'Flipkart Gift Card', points: 4500, category: 'gift-cards', image: '🛒', description: 'Gift card for Flipkart' },
        { id: 5, name: 'Swiggy Gift Card', points: 3500, category: 'gift-cards', image: '🍔', description: 'Gift card for Swiggy food delivery' },
        { id: 6, name: 'Zomato Gift Card', points: 3500, category: 'gift-cards', image: '🍕', description: 'Gift card for Zomato food delivery' },

        // Travel & Holidays
        { id: 7, name: 'Trip to Manali', points: 40000, category: 'travel', image: '🏔️', description: '3 nights stay with sightseeing' },
        { id: 8, name: 'Trip to Kanyakumari', points: 30000, category: 'travel', image: '🌊', description: '2 nights stay with temple visits' },
        { id: 9, name: 'Goa Beach Holiday', points: 45000, category: 'travel', image: '🏖️', description: '4 nights beach resort stay' },
        { id: 10, name: 'Jaipur Heritage Trip', points: 28000, category: 'travel', image: '🏰', description: '2 nights with palace tours' },
        { id: 11, name: 'Ooty Hill Station Trip', points: 38000, category: 'travel', image: '⛰️', description: '3 nights hill station getaway' },

        // Shopping & Electronics
        { id: 12, name: 'Bluetooth Headphones', points: 12000, category: 'shopping', image: '🎧', description: 'Premium wireless headphones' },
        { id: 13, name: 'Smart Watch', points: 18000, category: 'shopping', image: '⌚', description: 'Feature-rich smartwatch' },
        { id: 14, name: 'Wireless Earbuds', points: 15000, category: 'shopping', image: '🎵', description: 'True wireless earbuds' },
        { id: 15, name: 'Smartphone Voucher', points: 22000, category: 'shopping', image: '📱', description: 'Voucher for smartphone purchase' },
        { id: 16, name: 'Laptop Bag', points: 6000, category: 'shopping', image: '💼', description: 'Premium laptop backpack' },

        // Dining & Lifestyle
        { id: 17, name: 'Dinner for Two', points: 8000, category: 'dining', image: '🥂', description: 'Fine dining experience for 2' },
        { id: 18, name: 'Café Voucher', points: 4000, category: 'dining', image: '☕', description: 'Premium café voucher' },
        { id: 19, name: 'Movie Tickets', points: 5000, category: 'dining', image: '🎬', description: 'Pair of premium movie tickets' },
        { id: 20, name: 'Spa Voucher', points: 10000, category: 'dining', image: '💆', description: 'Relaxing spa treatment' },

        // Health & Fitness
        { id: 21, name: 'Gym Membership (3 months)', points: 20000, category: 'health', image: '🏋️', description: '3-month gym access' },
        { id: 22, name: 'Yoga Classes', points: 7000, category: 'health', image: '🧘', description: '1-month yoga classes' },
        { id: 23, name: 'Fitness Band', points: 9000, category: 'health', image: '📿', description: 'Activity tracking band' },
        { id: 24, name: 'Nutrition Consultation', points: 6000, category: 'health', image: '🥗', description: 'Expert nutrition advice' },

        // Learning & Subscriptions
        { id: 25, name: 'Online Course Voucher', points: 10000, category: 'learning', image: '🎓', description: 'Learn any skill online' },
        { id: 26, name: 'E-Book Subscription', points: 5000, category: 'learning', image: '📖', description: '6-month e-book access' },
        { id: 27, name: 'Coding Platform Access', points: 12000, category: 'learning', image: '💻', description: '1-year coding platform' },
        { id: 28, name: 'Music Subscription', points: 4000, category: 'learning', image: '🎵', description: '6-month music streaming' }
    ];

    selectedCategory = 'all';
    filteredItems: RewardItem[] = [];
    cart: CartItem[] = [];
    showCart = false;
    customerPoints = 45000; // Mock customer points

    ngOnInit(): void {
        this.filteredItems = [...this.allItems];
    }

    selectCategory(categoryId: string): void {
        this.selectedCategory = categoryId;
        if (categoryId === 'all') {
            this.filteredItems = [...this.allItems];
        } else {
            this.filteredItems = this.allItems.filter(item => item.category === categoryId);
        }
    }

    addToCart(item: RewardItem): void {
        const existingItem = this.cart.find(i => i.id === item.id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.cart.push({ ...item, quantity: 1 });
        }
    }

    removeFromCart(itemId: number): void {
        this.cart = this.cart.filter(item => item.id !== itemId);
    }

    updateQuantity(itemId: number, change: number): void {
        const item = this.cart.find(i => i.id === itemId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromCart(itemId);
            }
        }
    }

    get cartTotal(): number {
        return this.cart.reduce((sum, item) => sum + (item.points * item.quantity), 0);
    }

    get cartItemCount(): number {
        return this.cart.reduce((sum, item) => sum + item.quantity, 0);
    }

    get canRedeem(): boolean {
        return this.cart.length > 0 && this.cartTotal <= this.customerPoints;
    }

    toggleCart(): void {
        this.showCart = !this.showCart;
    }

    isInCart(itemId: number): boolean {
        return this.cart.some(item => item.id === itemId);
    }

    redeemCart(): void {
        if (!this.canRedeem) return;

        if (confirm(`Are you sure you want to redeem ${this.cartItemCount} items for ${this.cartTotal.toLocaleString()} points?`)) {
            alert('Redemption successful! Your rewards will be processed.');
            this.customerPoints -= this.cartTotal;
            this.cart = [];
            this.showCart = false;
        }
    }

    getCategoryName(): string {
        if (this.selectedCategory === 'all') {
            return 'All Rewards';
        }
        const category = this.categories.find(c => c.id === this.selectedCategory);
        return category ? category.name : 'All Rewards';
    }
}
