// @ts-nocheck
export const onlyNumbers = (value: string): string => {
    return value.replace(/[^0-9]/g, '');
}


export const formatPhoneNumber = (value: string, format: '(###) ###-####' | '###-###-####'): string => {

    const numbers = value.replace(/\D/g, '');

    let formattedNumber = '';

    if (format === '(###) ###-####') {
        if (numbers.length > 0) {
            formattedNumber = `(${numbers.slice(0, 3)}`;

            if (numbers.length > 3) {
                formattedNumber += `) ${numbers.slice(3, 6)}`;

                if (numbers.length > 6) {
                    formattedNumber += `-${numbers.slice(6, 10)}`;
                }
            }
        }
    }

    if (format === '###-###-####') {
        if (numbers.length > 0) {
            formattedNumber = `${numbers.slice(0, 3)}`;

            if (numbers.length > 3) {
                formattedNumber += `-${numbers.slice(3, 6)}`;

                if (numbers.length > 6) {
                    formattedNumber += `-${numbers.slice(6, 10)}`;
                }
            }
        }
    }

    return formattedNumber;
}


export const truncateText = (text: string | null, maxLength: number = 100): string => {
    if (!text) return '';

    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trimEnd() + '...';
}