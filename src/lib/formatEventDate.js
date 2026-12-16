const DATE_FORMATS = {
    full: {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    },
    short: {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    },
};

export const formatEventDate = (isoString, format = 'full', locale = 'en-US') => {
    const date = new Date(isoString);

    if (format === 'time') {
        return new Intl.DateTimeFormat(locale, {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
            timeZone: 'Asia/Karachi',
        }).format(date);
    }

    return new Intl.DateTimeFormat(locale, {
        ...DATE_FORMATS[format],
        timeZone: 'Asia/Karachi',
    }).format(date);
};

export const formatEventTime = (time, locale = 'en-US') => {
    const date = new Date(`1970-01-01T${time}:00`);
    return new Intl.DateTimeFormat(locale, {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    }).format(date);
};
