export const LoanConfig = {
    minAmount: 50,
    maxAmount: 300,
    amountStep: 10,
    defaultAmount: 150,

    terms: [1, 2, 3], // meses (máximo 3 cuotas)
    defaultTerm: 3,

    // TEM = Tasa Efectiva Mensual del 5%
    monthlyRate: 0.05, // 5% mensual
    annualRate: 0.05 * 12, // 60% nominal anual (solo informativo)

    // Gasto administrativo fijo por cuota
    adminFee: 8, // S/ 8 por cada cuota

    currency: 'S/',
    currencyCode: 'PEN',

    // Nota legal
    disclaimer:
        'TEM del 5%. Gasto administrativo de S/ 8 por cuota. Las condiciones pueden variar según evaluación crediticia y normativa vigente.',
};

export const CompanyInfo = {
    name: 'MINI CASH LOS ANDES S.A.C.',
    shortName: 'MINI CASH',
    ruc: '',
    phone: '+51 922 163 731',
    whatsapp: '51922163731',
    whatsappLink: 'https://wa.me/51922163731',
    email: '',
    address: '',
    city: 'Perú',
    slogan: 'Tu aliado financiero de confianza',
    description:
        'Somos una empresa dedicada a brindar soluciones financieras accesibles y confiables para nuestros clientes.',
};
