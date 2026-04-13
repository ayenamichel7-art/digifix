import axios from 'axios';

const api = axios.create({
    baseURL: 'https://hands-translations-fabrics-bandwidth.trycloudflare.com',
    withCredentials: true,
    headers: {
        'Accept': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        'Origin': 'https://plastics-clips-photographer-bills.trycloudflare.com',
        'Referer': 'https://plastics-clips-photographer-bills.trycloudflare.com/'
    }
});

async function testLogin() {
    try {
        console.log("Fetching CSRF cookie...");
        await api.get('/sanctum/csrf-cookie');
        console.log("Cookie successfully fetched.");
        
        console.log("Attempting login...");
        const response = await api.post('/login', {
            email: 'admin@digifix.com',
            password: 'password2026'
        });
        console.log("Login Success!", response.data);
    } catch (error) {
        console.error("Login Failed:", error.response ? error.response.status : error.message);
        if (error.response?.data) {
             console.error("Data:", error.response.data);
        }
    }
}
testLogin();
