import { Month } from '../enum/month'

export const formatDate = (date: string) => {
    return date.split('-').reverse().map((element, index) => {
        if (index === 1) {
            const month = element.split('');
            return month[0] === '0' ? Month[month[1]] : Month[element];
        } else {
            return element;
        }
    });
}