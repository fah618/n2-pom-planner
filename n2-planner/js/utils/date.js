export const iso = d => d.toISOString().slice(0, 10);
export const today = () => iso(new Date(Date.now() - new Date().getTimezoneOffset() * 60000));
export const day = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
