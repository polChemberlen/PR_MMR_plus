import jwt from 'jsonwebtoken';

class TokenService {
    generateToken(payload) {
        console.log('Ключ для подписи: ', process.env.JWT_SECRET_KEY);
        const token = jwt.sign(
            payload, 
            process.env.JWT_SECRET_KEY, 
            {expiresIn: '24h'}
        );
        
        return token;
    }

    validateToken (token) {
        try {
            console.log('Ключ для проверки: ', process.env.JWT_SECRET_KEY);
            return jwt.verify(token, process.env.JWT_SECRET_KEY);
        } catch (e) {
            return null;
        }
    }
}

export default new TokenService();