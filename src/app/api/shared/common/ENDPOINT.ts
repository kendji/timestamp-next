export const ENDPOINT =
    typeof window !== 'undefined' && window.location.hostname.includes('localhost')
        ? 'http://localhost:3000/'
        : 'https://kanban.appvault.jp/';
