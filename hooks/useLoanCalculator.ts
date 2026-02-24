/**
 * Hook que calcula el préstamo automáticamente.
 *
 * Fórmula (Sistema Francés con gasto administrativo):
 * 1. Se calcula la cuota base con: Cuota = P × r × (1+r)^n / ((1+r)^n - 1)
 *    donde P = monto prestado, r = TEM (5%), n = número de cuotas
 * 2. A cada cuota se le suma S/ 8 de gasto administrativo
 * 3. Todos los montos se redondean a números enteros (sin decimales)
 */
import { useState, useMemo } from 'react';
import { LoanConfig } from '../constants/loanConfig';

export interface AmortizationRow {
    month: number;
    payment: number;     // Cuota base (capital + interés)
    principal: number;   // Parte que reduce tu deuda
    interest: number;    // Parte que es interés
    adminFee: number;    // Gasto administrativo fijo (S/ 8)
    totalPayment: number; // Cuota total a pagar (cuota base + gasto admin)
    balance: number;     // Lo que aún debes
}

export interface LoanCalculation {
    monthlyPayment: number;   // Cuota base mensual
    adminFee: number;         // Gasto admin por cuota
    monthlyTotal: number;     // Cuota total (base + admin)
    totalPayment: number;     // Total a devolver
    totalInterest: number;    // Total de intereses
    totalAdminFees: number;   // Total de gastos administrativos
    amortization: AmortizationRow[];
}

export function useLoanCalculator() {
    const [amount, setAmount] = useState(LoanConfig.defaultAmount);
    const [term, setTerm] = useState(LoanConfig.defaultTerm);

    const calculation = useMemo((): LoanCalculation => {
        const r = LoanConfig.monthlyRate; // TEM 5%
        const n = term;
        const P = amount;
        const adminFee = LoanConfig.adminFee; // S/ 8

        // Cuota base fija (sistema francés: capital + interés)
        let monthlyPayment: number;
        if (r === 0) {
            monthlyPayment = P / n;
        } else {
            monthlyPayment = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        }

        // Cuota total = cuota base + gasto administrativo
        const monthlyTotal = monthlyPayment + adminFee;

        // Totales
        const totalPayment = monthlyTotal * n;
        const totalInterest = (monthlyPayment * n) - P;
        const totalAdminFees = adminFee * n;

        // Tabla de amortización
        let balance = P;
        const amortization: AmortizationRow[] = [];

        for (let i = 1; i <= n; i++) {
            const interest = balance * r;
            const principal = monthlyPayment - interest;
            balance = balance - principal;

            amortization.push({
                month: i,
                payment: Math.round(monthlyPayment),
                principal: Math.round(principal),
                interest: Math.round(interest),
                adminFee: adminFee,
                totalPayment: Math.round(monthlyPayment + adminFee),
                balance: Math.max(0, Math.round(balance)),
            });
        }

        return {
            monthlyPayment: Math.round(monthlyPayment),
            adminFee,
            monthlyTotal: Math.round(monthlyTotal),
            totalPayment: Math.round(totalPayment),
            totalInterest: Math.round(totalInterest),
            totalAdminFees,
            amortization,
        };
    }, [amount, term]);

    return {
        amount,
        setAmount,
        term,
        setTerm,
        calculation,
    };
}
