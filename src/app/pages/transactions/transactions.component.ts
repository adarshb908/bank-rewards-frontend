import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface Transaction {
    id: number;
    cardId: number;
    maskedCardNumber: string;
    amount: number;
    date: Date;
    merchant: string;
    category: string;
    status: 'Completed' | 'Pending' | 'Failed';
    rewardPoints: number;
    processed: boolean;
}

@Component({
    selector: 'app-transactions',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink],
    templateUrl: './transactions.component.html',
    styleUrl: './transactions.component.scss'
})
export class TransactionsComponent implements OnInit {
    transactions: Transaction[] = [];
    filteredTransactions: Transaction[] = [];
    searchQuery = '';
    selectedCardId = 'all';
    isGenerating = false;
    isProcessing = false;

    cards = [
        { id: 1, maskedNumber: '**** 0366' },
        { id: 2, maskedNumber: '**** 9903' },
        { id: 3, maskedNumber: '**** 7890' },
        { id: 4, maskedNumber: '**** 6531' },
        { id: 5, maskedNumber: '**** 9904' }
    ];

    merchants = [
        'Amazon India', 'Flipkart', 'BigBasket', 'Swiggy', 'Zomato',
        'Uber India', 'Ola Cabs', 'BookMyShow', 'MakeMyTrip', 'IRCTC',
        'Reliance Digital', 'Croma', 'Myntra', 'Nykaa', 'PharmEasy',
        'PetrolPump', 'DMart', 'More Supermarket', 'Spencer\'s', 'Metro Cash'
    ];

    categories = ['Shopping', 'Food & Dining', 'Travel', 'Entertainment', 'Groceries', 'Fuel', 'Healthcare', 'Utilities'];

    // Pagination
    currentPage = 1;
    itemsPerPage = 15;

    ngOnInit(): void {
        this.loadTransactions();
    }

    loadTransactions(): void {
        // Generate some mock transactions
        this.transactions = this.generateMockTransactions(75);
        this.applyFilters();
    }

    generateMockTransactions(count: number): Transaction[] {
        const txns: Transaction[] = [];
        for (let i = 0; i < count; i++) {
            const cardId = Math.floor(Math.random() * 5) + 1;
            const amount = Math.floor(Math.random() * (50000 - 500 + 1)) + 500;
            txns.push({
                id: i + 1,
                cardId: cardId,
                maskedCardNumber: this.cards.find(c => c.id === cardId)?.maskedNumber || '**** 0000',
                amount: amount,
                date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
                merchant: this.merchants[Math.floor(Math.random() * this.merchants.length)],
                category: this.categories[Math.floor(Math.random() * this.categories.length)],
                status: Math.random() > 0.1 ? 'Completed' : (Math.random() > 0.5 ? 'Pending' : 'Failed'),
                rewardPoints: Math.floor(amount * (Math.random() > 0.5 ? 0.1 : 0.05)),
                processed: Math.random() > 0.3
            });
        }
        return txns.sort((a, b) => b.date.getTime() - a.date.getTime());
    }

    applyFilters(): void {
        let filtered = [...this.transactions];

        if (this.selectedCardId !== 'all') {
            filtered = filtered.filter(t => t.cardId === parseInt(this.selectedCardId));
        }

        if (this.searchQuery) {
            const query = this.searchQuery.toLowerCase();
            filtered = filtered.filter(t =>
                t.merchant.toLowerCase().includes(query) ||
                t.category.toLowerCase().includes(query)
            );
        }

        this.filteredTransactions = filtered;
        this.currentPage = 1;
    }

    get paginatedTransactions(): Transaction[] {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        return this.filteredTransactions.slice(start, start + this.itemsPerPage);
    }

    get totalPages(): number {
        return Math.ceil(this.filteredTransactions.length / this.itemsPerPage);
    }

    get unprocessedCount(): number {
        return this.transactions.filter(t => !t.processed && t.status === 'Completed').length;
    }

    get totalUnprocessedPoints(): number {
        return this.transactions
            .filter(t => !t.processed && t.status === 'Completed')
            .reduce((sum, t) => sum + t.rewardPoints, 0);
    }

    generateTransactions(): void {
        if (!this.selectedCardId || this.selectedCardId === 'all') {
            alert('Please select a specific card to generate transactions');
            return;
        }

        this.isGenerating = true;

        setTimeout(() => {
            const cardId = parseInt(this.selectedCardId);
            const newTxns: Transaction[] = [];

            for (let i = 0; i < 50; i++) {
                const amount = Math.floor(Math.random() * (50000 - 500 + 1)) + 500;
                newTxns.push({
                    id: this.transactions.length + i + 1,
                    cardId: cardId,
                    maskedCardNumber: this.cards.find(c => c.id === cardId)?.maskedNumber || '**** 0000',
                    amount: amount,
                    date: new Date(),
                    merchant: this.merchants[Math.floor(Math.random() * this.merchants.length)],
                    category: this.categories[Math.floor(Math.random() * this.categories.length)],
                    status: 'Completed',
                    rewardPoints: Math.floor(amount * 0.05),
                    processed: false
                });
            }

            this.transactions = [...newTxns, ...this.transactions];
            this.applyFilters();
            this.isGenerating = false;
            alert('50 transactions generated successfully!');
        }, 2000);
    }

    processRewards(): void {
        const unprocessed = this.transactions.filter(t => !t.processed && t.status === 'Completed');
        if (unprocessed.length === 0) {
            alert('No unprocessed transactions to process');
            return;
        }

        this.isProcessing = true;

        setTimeout(() => {
            unprocessed.forEach(t => t.processed = true);
            this.isProcessing = false;
            alert(`Processed ${unprocessed.length} transactions! Total points: ${this.totalUnprocessedPoints.toLocaleString()}`);
        }, 1500);
    }

    onFilterChange(): void {
        this.applyFilters();
    }

    goToPage(page: number): void {
        if (page >= 1 && page <= this.totalPages) {
            this.currentPage = page;
        }
    }

    getCategoryIcon(category: string): string {
        const icons: Record<string, string> = {
            'Shopping': '🛍️',
            'Food & Dining': '🍽️',
            'Travel': '✈️',
            'Entertainment': '🎬',
            'Groceries': '🥬',
            'Fuel': '⛽',
            'Healthcare': '💊',
            'Utilities': '💡'
        };
        return icons[category] || '📦';
    }
}
