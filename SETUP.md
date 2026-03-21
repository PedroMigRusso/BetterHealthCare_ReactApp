# Setup Guide - BetterHealthCare React App

## Initial Setup

### 1. Install Dependencies
Dependencies have been pre-installed via npm. If you need to reinstall them:

```bash
npm install
```

### 2. Environment Configuration

Copy the `.env.example` file to `.env.local`:

```bash
cp .env.example .env.local
```

Then update the `.env.local` file with your configuration:

```
VITE_API_URL=https://localhost:7000/api
```

Make sure your BetterHealthCare API is running on `https://localhost:7000`.

### 3. CORS Configuration

The BetterHealthCare API needs to allow requests from the React app. Add CORS configuration to your `Program.cs`:

```csharp
// In Program.cs, add:
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", builder =>
    {
        builder
            .WithOrigins("http://localhost:3000")
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials();
    });
});

// And in the middleware:
app.UseCors("AllowReactApp");
```

### 4. SSL Certificate (for local development)

Since the API uses HTTPS on `https://localhost:7000`, you might need to handle self-signed certificates in development. The vite.config.ts already has `secure: false` for the proxy, which allows self-signed certificates.

## Running the Application

### Development Mode

```bash
npm run dev
```

The application will start on `http://localhost:3000` with hot module replacement enabled.

### Production Build

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

This allows you to preview the production build locally before deploying.

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── components/        # Reusable React components
├── services/         # API service files
│   ├── api.ts            # Axios instance with interceptors
│   ├── patientService.ts         # Patient API calls
│   ├── medicalFileService.ts     # Medical file API calls
│   ├── patientActionService.ts   # Patient action API calls
│   └── procedureService.ts       # Procedure API calls
├── pages/            # Page level components
├── App.tsx           # Main App component
├── main.tsx          # Application entry point  
├── App.css           # App styles
└── index.css         # Global styles

public/              # Static assets
package.json         # Project dependencies and scripts
tsconfig.json        # TypeScript configuration
vite.config.ts       # Vite configuration
index.html           # HTML template
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Troubleshooting

### API Connection Issues

1. **Verify the API is running**: Make sure BetterHealthCare API is running on `https://localhost:7000`
2. **CORS errors**: Check that CORS is properly configured in the API
3. **SSL certificate warnings**: These are expected for self-signed certificates in development

### Port Already in Use

If port 3000 is already in use, you can change it in `vite.config.ts`:

```typescript
server: {
  port: 3001,  // or any other available port
}
```

### Dependencies Issues

If you encounter issues, try clearing node_modules and reinstalling:

```bash
rm -r node_modules package-lock.json
npm install
```

## Next Steps

1. Create React components in `src/components/`
2. Create page components in `src/pages/`
3. Use the service files to make API calls
4. Customize styling with CSS files
5. Build and deploy to production

## Additional Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Axios Documentation](https://axios-http.com/)
