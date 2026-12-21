# Full-Stack-E-Commerce-MERN-APP
Full Stack E-Commerce MERN APP

![Alt text](Full%20Stack%20E-Commerce%20MERN%20App.png?raw=true "Title")

## Deployment

The frontend and API are separate deployments. Deploy the `frontend` directory as
the Vercel frontend and the `backend` directory as a separate Vercel project. The
backend project uses `backend/vercel.json` to route requests to the Express API.

Configure these environment variables in the frontend Vercel project and redeploy:

- `REACT_APP_BACKEND_URL`: the backend deployment origin, without a trailing slash
  (for example, `https://your-api.vercel.app`)
- `REACT_APP_CLOUD_NAME_CLOUDINARY`: your Cloudinary cloud name
- `REACT_APP_STRIPE_PUBLIC_KEY`: your Stripe publishable key

Configure these variables in the backend Vercel project and redeploy:

- `MONGODB_URI`: the MongoDB connection string
- `TOKEN_SECRET_KEY`: a long, random signing secret
- `FRONTEND_URL`: the frontend Vercel origin (comma-separate additional allowed origins)
- `STRIPE_SECRET_KEY` and `STRIPE_ENDPOINT_WEBHOOK_SECRET_KEY`: Stripe credentials

The API must be reachable over HTTPS for login cookies to work cross-site. Product
images are served from the Cloudinary URLs saved with each product.

Copy `frontend/.env.example` and `backend/.env.example` to `.env` for local
development. Never commit `.env` files.
