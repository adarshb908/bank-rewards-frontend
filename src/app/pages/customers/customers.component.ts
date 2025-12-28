import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
    type: 'Regular' | 'Premium';
    associationDate: Date;
    yearsWithBank: number;
    totalCards: number;
    rewardPoints: number;
    status: 'Active' | 'Inactive';
}

@Component({
    selector: 'app-customers',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink],
    templateUrl: './customers.component.html',
    styleUrl: './customers.component.scss'
})
export class CustomersComponent implements OnInit {
    customers: Customer[] = [];
    filteredCustomers: Customer[] = [];
    searchQuery = '';
    selectedFilter = 'all';
    showCreateModal = false;
    isLoading = false;

    // Pagination
    currentPage = 1;
    itemsPerPage = 10;
    totalPages = 1;

    // New customer form
    newCustomer = {
        name: '',
        email: '',
        phone: '',
        associationDate: ''
    };

    ngOnInit(): void {
        this.loadCustomers();
    }

    loadCustomers(): void {
        // Mock data - replace with API call
        this.customers = [
            { id: 1, name: 'Priya Sharma', email: 'priya.sharma@email.com', phone: '+91 98765 43210', type: 'Premium', associationDate: new Date('2020-03-15'), yearsWithBank: 4, totalCards: 3, rewardPoints: 45000, status: 'Active' },
            { id: 2, name: 'Rahul Verma', email: 'rahul.verma@email.com', phone: '+91 87654 32109', type: 'Regular', associationDate: new Date('2023-06-20'), yearsWithBank: 1, totalCards: 2, rewardPoints: 12500, status: 'Active' },
            { id: 3, name: 'Anita Singh', email: 'anita.singh@email.com', phone: '+91 76543 21098', type: 'Premium', associationDate: new Date('2019-11-10'), yearsWithBank: 5, totalCards: 4, rewardPoints: 78000, status: 'Active' },
            { id: 4, name: 'Vikram Patel', email: 'vikram.patel@email.com', phone: '+91 65432 10987', type: 'Regular', associationDate: new Date('2024-01-05'), yearsWithBank: 0, totalCards: 1, rewardPoints: 3500, status: 'Active' },
            { id: 5, name: 'Meera Iyer', email: 'meera.iyer@email.com', phone: '+91 54321 09876', type: 'Premium', associationDate: new Date('2021-07-25'), yearsWithBank: 3, totalCards: 2, rewardPoints: 56000, status: 'Active' },
            { id: 6, name: 'Arjun Reddy', email: 'arjun.reddy@email.com', phone: '+91 43210 98765', type: 'Regular', associationDate: new Date('2022-09-12'), yearsWithBank: 2, totalCards: 1, rewardPoints: 8900, status: 'Active' },
            { id: 7, name: 'Kavitha Nair', email: 'kavitha.nair@email.com', phone: '+91 32109 87654', type: 'Premium', associationDate: new Date('2018-04-30'), yearsWithBank: 6, totalCards: 5, rewardPoints: 125000, status: 'Active' },
            { id: 8, name: 'Suresh Kumar', email: 'suresh.kumar@email.com', phone: '+91 21098 76543', type: 'Regular', associationDate: new Date('2023-12-01'), yearsWithBank: 0, totalCards: 1, rewardPoints: 1200, status: 'Inactive' },
            { id: 9, name: 'Deepa Menon', email: 'deepa.menon@email.com', phone: '+91 10987 65432', type: 'Premium', associationDate: new Date('2020-08-18'), yearsWithBank: 4, totalCards: 3, rewardPoints: 67500, status: 'Active' },
            { id: 10, name: 'Ravi Shankar', email: 'ravi.shankar@email.com', phone: '+91 09876 54321', type: 'Regular', associationDate: new Date('2024-02-28'), yearsWithBank: 0, totalCards: 1, rewardPoints: 2100, status: 'Active' },
            { id: 11, name: 'Lakshmi Devi', email: 'lakshmi.devi@email.com', phone: '+91 98712 34567', type: 'Premium', associationDate: new Date('2019-05-22'), yearsWithBank: 5, totalCards: 4, rewardPoints: 89000, status: 'Active' },
            { id: 12, name: 'Karthik Raja', email: 'karthik.raja@email.com', phone: '+91 87612 34568', type: 'Regular', associationDate: new Date('2022-11-15'), yearsWithBank: 2, totalCards: 2, rewardPoints: 15600, status: 'Active' },
        ];
        this.applyFilters();
    }

    applyFilters(): void {
        let filtered = [...this.customers];

        // Search filter
        if (this.searchQuery) {
            const query = this.searchQuery.toLowerCase();
            filtered = filtered.filter(c =>
                c.name.toLowerCase().includes(query) ||
                c.email.toLowerCase().includes(query) ||
                c.phone.includes(query)
            );
        }

        // Type filter
        if (this.selectedFilter !== 'all') {
            filtered = filtered.filter(c => c.type.toLowerCase() === this.selectedFilter);
        }

        this.filteredCustomers = filtered;
        this.totalPages = Math.ceil(this.filteredCustomers.length / this.itemsPerPage);
        this.currentPage = 1;
    }

    get paginatedCustomers(): Customer[] {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        return this.filteredCustomers.slice(start, start + this.itemsPerPage);
    }

    onSearch(): void {
        this.applyFilters();
    }

    onFilterChange(): void {
        this.applyFilters();
    }

    goToPage(page: number): void {
        if (page >= 1 && page <= this.totalPages) {
            this.currentPage = page;
        }
    }

    openCreateModal(): void {
        this.showCreateModal = true;
        this.newCustomer = { name: '', email: '', phone: '', associationDate: '' };
    }

    closeCreateModal(): void {
        this.showCreateModal = false;
    }

    createCustomer(): void {
        if (!this.newCustomer.name || !this.newCustomer.email) {
            return;
        }

        this.isLoading = true;

        // Simulate API call
        setTimeout(() => {
            const associationDate = new Date(this.newCustomer.associationDate || new Date());
            const yearsWithBank = Math.floor((new Date().getTime() - associationDate.getTime()) / (365.25 * 24 * 60 * 60 * 1000));

            const customer: Customer = {
                id: this.customers.length + 1,
                name: this.newCustomer.name,
                email: this.newCustomer.email,
                phone: this.newCustomer.phone,
                type: yearsWithBank >= 3 ? 'Premium' : 'Regular',
                associationDate: associationDate,
                yearsWithBank: yearsWithBank,
                totalCards: 0,
                rewardPoints: 0,
                status: 'Active'
            };

            this.customers.unshift(customer);
            this.applyFilters();
            this.isLoading = false;
            this.closeCreateModal();
        }, 1000);
    }

    deleteCustomer(customer: Customer): void {
        if (confirm(`Are you sure you want to delete ${customer.name}?`)) {
            this.customers = this.customers.filter(c => c.id !== customer.id);
            this.applyFilters();
        }
    }

    getPages(): number[] {
        const pages: number[] = [];
        for (let i = 1; i <= this.totalPages; i++) {
            pages.push(i);
        }
        return pages;
    }
}
