/**
 * Holiday Service
 * Integrates with Nager.Date API to fetch public holidays.
 */

const BASE_URL = 'https://date.nager.at/api/v3/PublicHolidays';

export const getHolidays = async (countryCode = 'PE') => {
    const year = new Date().getFullYear();
    try {
        const response = await fetch(`${BASE_URL}/${year}/${countryCode}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch holidays: ${response.statusText}`);
        }
        const data = await response.json();
        return { data, error: null };
    } catch (err) {
        console.error('[HolidayService] Error:', err);
        return { data: [], error: err.message };
    }
};
