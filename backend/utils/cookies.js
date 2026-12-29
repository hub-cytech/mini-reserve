const { duration } = require('./token');

const COOKIE_NAME = 'mini_reserve_token';

const cookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
});

const setAuthCookie = (res, token) => {
    res.cookie(COOKIE_NAME, token, { ...cookieOptions(), maxAge: duration });
};

const clearAuthCookie = (res) => {
    res.clearCookie(COOKIE_NAME, cookieOptions());
};

const readAuthCookie = (req) => {
    const cookies = req.headers.cookie || '';

    for (const item of cookies.split(';')) {
        const [name, ...value] = item.trim().split('=');
        if (name === COOKIE_NAME && value.length > 0) {
            try {
                return decodeURIComponent(value.join('='));
            } catch {
                return null;
            }
        }
    }

    return null;
};

const readRequestToken = (req) => {
    const authorization = req.headers.authorization || '';
    return authorization.startsWith('Bearer ')
        ? authorization.slice(7)
        : readAuthCookie(req);
};

module.exports = { setAuthCookie, clearAuthCookie, readAuthCookie, readRequestToken };
