
const cors = require('cors');
const next = require('next');
const Pusher = require('pusher');

// Protects against well-known web vulnerabilities by setting HTTP headers appropriately
// const helmet = require('helmet'); // Causes issues with Pusher and Next.js, so it's commented out for now. Consider using it in production with proper configuration.
const express = require('express');

// Denial of Service Protection - Limits repeated requests to public APIs and/or endpoints such as password reset
const rateLimit = require('express-rate-limit');

const bodyParser = require('body-parser');
const dotenv = require('dotenv').config();
const Sentiment = require('sentiment');


const dev = process.env.NODE_ENV !== 'production';
const port = process.env.PORT || 3000;

const app = next({ dev });
const handler = app.getRequestHandler();
const sentiment = new Sentiment();

// Ensure that your pusher credentials are properly set in the .env file
// Using the specified variables
const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID,
  key: process.env.PUSHER_APP_KEY,
  secret: process.env.PUSHER_APP_SECRET,
  cluster: process.env.PUSHER_APP_CLUSTER,
  encrypted: true
});

app.prepare()
  .then(() => {
  
    const server = express();
    
    //server.use(helmet());

    const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        error: 'Too many requests. Please try again later.'
    }
    });
    
    const allowedOrigins = [
      'http://localhost:3000',
      'https://realtime-chat-app-oilv.onrender.com'
    ];

    server.use(cors({
      origin: function(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }

        callback(new Error('Not allowed by CORS'));
      }
    }));
    server.use(bodyParser.json());
    server.use(bodyParser.urlencoded({ extended: true }));
    // server.use(limiter);
    
    server.get('*', (req, res) => {
      return handler(req, res);
    });

    const chatHistory = { messages: [] };

    server.post('/message', (req, res, next) => {
    const { user = '', message = '', timestamp = +new Date() } = req.body;
    
    // Input validation - XSS prevention and length checks
    if (typeof user !== 'string' || typeof message !== 'string') {
        return res.status(400).json({ error: 'Invalid input' });
    }

    if (user.length > 50) {
        return res.status(400).json({ error: 'Username too long' });
    }

    if (message.length > 500) {
        return res.status(400).json({ error: 'Message too long' });
    }
    
    const sentimentScore = sentiment.analyze(message).score;
    
    const chat = { user, message, timestamp, sentiment: sentimentScore };
    
    chatHistory.messages.push(chat);
    pusher.trigger('chat-room', 'new-message', { chat });

    return res.json({ status: 'success' });

    });
    
    server.post('/messages', (req, res, next) => {
    res.json({ ...chatHistory, status: 'success' });
    });
    
    server.listen(port, err => {
      if (err) throw err;
      console.log(`> Ready on http://localhost:${port}`);
    });
    
  })
  .catch(ex => {
    console.error(ex.stack);
    process.exit(1);
  });