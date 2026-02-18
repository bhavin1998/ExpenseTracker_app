
export const formatCurrency = (amount: number, currency: string = '$'): string => {
    const num = Number(amount);
    if (isNaN(num)) return `${currency}0.00`;
    return `${currency}${num.toFixed(2)}`;
};
