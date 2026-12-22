function capitalizeWords(value) {
    return value.toLowerCase().replace(/(?:^|\s)\S/g, (letter) => letter.toUpperCase());
}

function formatName(value) {
    return capitalizeWords(value.replace(/[0-9]/g, ''));
}

function formatPhone(value) {
    const digits = value.replace(/\D/g, '').slice(0, 11);

    if (!digits) {
        return '';
    }

    let formatted = `(${digits.slice(0, 2)})`;

    if (digits.length > 2) {
        formatted += ` ${digits.slice(2, 7)}`;
    }

    if (digits.length > 7) {
        formatted += `-${digits.slice(7)}`;
    }

    return formatted;
}

function bindMask(input, format) {
    input.addEventListener('input', () => {
        input.value = format(input.value);
    });
}
