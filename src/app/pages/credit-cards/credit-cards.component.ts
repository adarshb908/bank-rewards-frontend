import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface CreditCard {
    id: number;
    cardNumber: string;
    maskedNumber: string;
    cardHolder: string;
    customerId: number;
    customerType: 'Regular' | 'Premium';
    expiryDate: string;
    cardType: 'Visa' | 'MasterCard' | 'RuPay';
    status: 'Active' | 'Blocked' | 'Expired';
    totalTransactions: number;
    totalAmount: number;
}

@Component({
    selector: 'app-credit-cards',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink],
    templateUrl: './credit-cards.component.html',
    styleUrl: './credit-cards.component.scss'
})
export class CreditCardsComponent implements OnInit {
    cards: CreditCard[] = [];
    filteredCards: CreditCard[] = [];
    searchQuery = '';
    showAddModal = false;
    isLoading = false;

    newCard = {
        customerId: '',
        cardNumber: '',
        cardHolder: '',
        expiryMonth: '',
        expiryYear: '',
        cardType: 'Visa'
    };

    ngOnInit(): void {
        this.loadCards();
    }

    loadCards(): void {
        this.cards = [
            { id: 1, cardNumber: '4532015112830366', maskedNumber: '**** **** **** 0366', cardHolder: 'PRIYA SHARMA', customerId: 1, customerType: 'Premium', expiryDate: '12/27', cardType: 'Visa', status: 'Active', totalTransactions: 156, totalAmount: 4567800 },
            { id: 2, cardNumber: '5425233430109903', maskedNumber: '**** **** **** 9903', cardHolder: 'RAHUL VERMA', customerId: 2, customerType: 'Regular', expiryDate: '08/26', cardType: 'MasterCard', status: 'Active', totalTransactions: 89, totalAmount: 1234500 },
            { id: 3, cardNumber: '6074819234567890', maskedNumber: '**** **** **** 7890', cardHolder: 'ANITA SINGH', customerId: 3, customerType: 'Premium', expiryDate: '03/28', cardType: 'RuPay', status: 'Active', totalTransactions: 234, totalAmount: 7890100 },
            { id: 4, cardNumber: '4716108999716531', maskedNumber: '**** **** **** 6531', cardHolder: 'VIKRAM PATEL', customerId: 4, customerType: 'Regular', expiryDate: '11/25', cardType: 'Visa', status: 'Blocked', totalTransactions: 45, totalAmount: 567800 },
            { id: 5, cardNumber: '5425233430109904', maskedNumber: '**** **** **** 9904', cardHolder: 'MEERA IYER', customerId: 5, customerType: 'Premium', expiryDate: '06/27', cardType: 'MasterCard', status: 'Active', totalTransactions: 178, totalAmount: 5678900 },
            { id: 6, cardNumber: '6074819234567891', maskedNumber: '**** **** **** 7891', cardHolder: 'ARJUN REDDY', customerId: 6, customerType: 'Regular', expiryDate: '09/26', cardType: 'RuPay', status: 'Active', totalTransactions: 67, totalAmount: 890100 },
            { id: 7, cardNumber: '4532015112830367', maskedNumber: '**** **** **** 0367', cardHolder: 'KAVITHA NAIR', customerId: 7, customerType: 'Premium', expiryDate: '01/29', cardType: 'Visa', status: 'Active', totalTransactions: 312, totalAmount: 12345600 },
            { id: 8, cardNumber: '5425233430109905', maskedNumber: '**** **** **** 9905', cardHolder: 'PRIYA SHARMA', customerId: 1, customerType: 'Premium', expiryDate: '04/27', cardType: 'MasterCard', status: 'Active', totalTransactions: 98, totalAmount: 2345600 },
        ];
        this.filteredCards = [...this.cards];
    }

    onSearch(): void {
        const query = this.searchQuery.toLowerCase();
        this.filteredCards = this.cards.filter(card =>
            card.cardHolder.toLowerCase().includes(query) ||
            card.cardNumber.includes(query) ||
            card.maskedNumber.includes(query)
        );
    }

    openAddModal(): void {
        this.showAddModal = true;
        this.newCard = {
            customerId: '',
            cardNumber: '',
            cardHolder: '',
            expiryMonth: '',
            expiryYear: '',
            cardType: 'Visa'
        };
    }

    closeAddModal(): void {
        this.showAddModal = false;
    }

    addCard(): void {
        if (!this.newCard.cardNumber || !this.newCard.cardHolder) return;

        // Check uniqueness
        if (this.cards.some(c => c.cardNumber === this.newCard.cardNumber)) {
            alert('Card number already exists!');
            return;
        }

        this.isLoading = true;
        setTimeout(() => {
            const card: CreditCard = {
                id: this.cards.length + 1,
                cardNumber: this.newCard.cardNumber,
                maskedNumber: '**** **** **** ' + this.newCard.cardNumber.slice(-4),
                cardHolder: this.newCard.cardHolder.toUpperCase(),
                customerId: parseInt(this.newCard.customerId) || 1,
                customerType: 'Regular',
                expiryDate: `${this.newCard.expiryMonth}/${this.newCard.expiryYear}`,
                cardType: this.newCard.cardType as 'Visa' | 'MasterCard' | 'RuPay',
                status: 'Active',
                totalTransactions: 0,
                totalAmount: 0
            };
            this.cards.unshift(card);
            this.filteredCards = [...this.cards];
            this.isLoading = false;
            this.closeAddModal();
        }, 1000);
    }

    getCardGradient(cardType: string): string {
        switch (cardType) {
            case 'Visa': return 'linear-gradient(135deg, #1a237e 0%, #3f51b5 100%)';
            case 'MasterCard': return 'linear-gradient(135deg, #ff6b35 0%, #f7c59f 100%)';
            case 'RuPay': return 'linear-gradient(135deg, #00695c 0%, #26a69a 100%)';
            default: return 'linear-gradient(135deg, #424242 0%, #757575 100%)';
        }
    }
}
