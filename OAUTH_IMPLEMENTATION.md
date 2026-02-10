# OAuth 2.0 Implementation Guide

## Overview
This document describes the industry-level OAuth 2.0 implementation in the Mentor Sir application, providing secure authentication through Google and GitHub providers.

## Architecture

### OAuth 2.0 Flow: Authorization Code Grant with PKCE

The application implements the OAuth 2.0 Authorization Code Grant flow with PKCE (Proof Key for Code Exchange) for enhanced security:

```
┌─────────────────────────────────────────────────────────────────┐
│                    User Browser                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Frontend (React)                                         │  │
│  │  - Generates PKCE challenge/verifier                      │  │
│  │  - Redirects to OAuth provider                            │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────┬─────────────────────────────────────────────┘
                     │ 1. Authorization Request
                     │    (state, code_challenge, scope)
                     ↓
         ┌──────────────────────────┐
         │   OAuth Provider         │
         │   (Google/GitHub)        │
         │  ┌────────────────────┐  │
         │  │  Auth Server       │  │
         │  └────────────────────┘  │
         │  ┌────────────────────┐  │
         │  │  Consent Screen    │  │
         │  └────────────────────┘  │
         └──────────────┬───────────┘
                        │ 2. Authorization Code
                        │    (code, state)
                        ↓
┌─────────────────────────────────────────────────────────────────┐
│                    Backend (Node.js)                            │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  OAuth Callback Handler                                  │  │
│  │  - Verifies state parameter                              │  │
│  │  - Exchanges code for token (PKCE verification)          │  │
│  │  - Creates/updates user in database                      │  │
│  │  - Generates JWT token                                   │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────┬───────────────────────────────────────────────┘
                 │ 3. Token Exchange
                 │    (code, code_verifier)
                 ↓
         ┌──────────────────────────┐
         │   OAuth Token Endpoint   │
         │   (Returns access token) │
         └──────────────┬───────────┘
                        │ 4. Access Token
                        │    + User Info
                        ↓
         ┌──────────────────────────┐
         │   User Info Endpoint     │
         │   (Fetch user profile)   │
         └──────────────┬───────────┘
                        │ 5. User Profile
                        ↓
┌─────────────────────────────────────────────────────────────────┐
│                    Frontend - Callback                          │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  OAuthCallback.jsx                                        │  │
│  │  - Receives token & user data from URL                   │  │
│  │  - Stores token in localStorage (secure)                 │  │
│  │  - Stores user data in state                             │  │
│  │  - Redirects to dashboard                                │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Frontend Implementation

### Components

#### 1. **OAuthLoginButtons.jsx** (Main OAuth Component)
Location: `src/components/Auth/OAuthLoginButtons.jsx`

**Features:**
- OAuth 2.0 Authorization Code Flow with PKCE
- Google OAuth support (✓ Implemented)
- GitHub OAuth support (✓ Implemented)
- Error handling with user-friendly messages
- Loading states with visual feedback
- Mobile-responsive design
- Accessibility (ARIA labels, semantic HTML)
- Security notice about data handling

**Key Props:**
```jsx
<OAuthLoginButtons 
  className=""              // Additional CSS classes
  showDivider={true}        // Show/hide OR divider
  dividerText="or continue with" // Customize divider text
/>
```

**PKCE Implementation:**
```javascript
// Generates cryptographically secure verifier and challenge
const { challenge } = await generatePKCE();

// Stored in session storage for verification
sessionStorage.setItem("oauth_challenge", challenge);
sessionStorage.setItem("oauth_state", state);
```

#### 2. **Login.jsx** (Test Page Integration)
Location: `src/test/pages/Login.jsx`

**Integration:**
```jsx
{/* OAuth 2.0 Section with Divider */}
{isLogin && (
  <div className="mt-8">
    <OAuthLoginButtons showDivider={true} dividerText="or continue with" />
  </div>
)}
```

**Features:**
- OAuth buttons appear only in login mode
- Positioned below the "Login" button
- Professional "or continue with" divider
- Responsive on mobile and desktop

#### 3. **AuthModal.jsx** (Modal Integration)
Location: `src/components/Auth/AuthModal.jsx`

**Integration:**
```jsx
{/* OAuth 2.0 Section - Only show in login mode */}
{isLogin && !otpMode && (
  <div className="mt-8">
    <OAuthLoginButtons showDivider={true} dividerText="or continue with" />
  </div>
)}
```

**Features:**
- OAuth buttons appear only during login mode
- Hidden during OTP verification
- Hidden during registration
- Consistent styling with modal theme

## Backend Implementation

### OAuth Routes
Location: `ms-backend/auth/oauthRoutes.js`

**Endpoints:**
- `GET /api/auth/oauth/google` - Initiate Google OAuth
- `GET /api/auth/oauth/google/callback` - Google OAuth callback handler
- `GET /api/auth/oauth/github` - Initiate GitHub OAuth
- `GET /api/auth/oauth/github/callback` - GitHub OAuth callback handler

### OAuth Strategies
Location: `ms-backend/auth/oauthStrategies.js`

**Configuration:**
- Passport.js Google Strategy (GoogleStrategy)
- Passport.js GitHub Strategy (GitHubStrategy)
- JWT token generation for secure sessions
- User creation/linking logic

**Features:**
- Automatic user creation on first OAuth login
- Email-based user lookup for linking accounts
- Profile picture synchronization
- OAuth provider tracking

### User Model
Location: `ms-backend/auth/User.js`

**OAuth Fields:**
```javascript
oauth: {
  google: {
    id: String,
    email: String,
    name: String,
    picture: String
  },
  github: {
    id: String,
    username: String,
    profileUrl: String,
    avatar: String
  }
}
```

## Security Features

### 1. PKCE (Proof Key for Code Exchange)
- Prevents authorization code interception attacks
- Required for public clients (browser-based apps)
- Implementation: SHA-256 hash of random verifier

### 2. State Parameter
- Prevents CSRF attacks
- Random state generated before redirect
- Verified on callback

### 3. Environment Variables
Required environment variables:
```env
# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# GitHub OAuth
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# JWT Secret
JWT_SECRET=your_jwt_secret_key

# URLs
BACKEND_URL=http://localhost:5000
FRONTEND_URL=http://localhost:5173
```

### 4. Token Security
- JWT tokens stored in localStorage (XSS mitigation through CSP)
- Secure httpOnly cookies (optional backend enhancement)
- Token expiration validation
- User data sanitization

### 5. OAuth Scopes
**Google:**
- `profile` - User's name and profile picture
- `email` - User's email address

**GitHub:**
- `user` - User profile information
- `read:user` - Read user profile data

## User Experience

### Desktop Layout
```
┌─────────────────────────────────────┐
│     Login Form                      │
│  ┌─────────────────────────────┐   │
│  │ [Email Input]               │   │
│  │ [Password Input]            │   │
│  │ [Login Button]              │   │
│  └─────────────────────────────┘   │
│                                   │
│         or continue with          │
│                                   │
│  ┌─────────────┐  ┌─────────────┐ │
│  │   Google    │  │   GitHub    │ │
│  └─────────────┘  └─────────────┘ │
│                                   │
│  By signing in, you agree to...   │
└─────────────────────────────────────┘
```

### Mobile Layout
```
┌──────────────────┐
│   Login Form     │
│ ┌──────────────┐ │
│ │ Email Input  │ │
│ │ Pass Input   │ │
│ │ Login Button │ │
│ └──────────────┘ │
│                  │
│  or continue     │
│      with        │
│                  │
│ ┌───────┐────────┤ │
│ │Google │ GitHub │ │
│ └───────┴────────┘ │
│                  │
│ By signing in... │
└──────────────────┘
```

## Error Handling

### Frontend Error Scenarios
1. **OAuth Initiation Failure**
   - User-friendly error message displayed
   - Retry button enabled
   - Console logging for debugging

2. **Network Errors**
   - Automatic retry mechanism
   - Timeout handling (3 seconds)
   - User notification

3. **Invalid State/Challenge**
   - Security validation failed
   - Redirect to login with error
   - Log security incident

### Backend Error Handling
1. **Invalid Authorization Code**
   - Not found or expired
   - Redirect with error parameter
   - Log failed attempt

2. **User Creation Failure**
   - Database error handling
   - Transaction rollback
   - Error response to frontend

3. **Token Generation Failure**
   - JWT signing error
   - Fallback to password auth
   - Error logging

## Testing

### Manual Testing Checklist
- [ ] Google OAuth flow completes successfully
- [ ] GitHub OAuth flow completes successfully
- [ ] User data is correctly synced
- [ ] Token is properly stored
- [ ] Redirect to dashboard works
- [ ] Back button doesn't break flow
- [ ] Mobile layout is responsive
- [ ] Error messages are helpful
- [ ] Security headers are present
- [ ] PKCE challenge is verified

### Browser DevTools Testing
```javascript
// Check OAuth state
console.log(sessionStorage.getItem('oauth_state'));
console.log(sessionStorage.getItem('oauth_challenge'));

// Check stored token
console.log(localStorage.getItem('token'));

// Check user data
console.log(JSON.parse(localStorage.getItem('user')));
```

## Troubleshooting

### Issue: "OAuth button doesn't work"
**Solutions:**
1. Check API_BASE_URL environment variable
2. Verify backend OAuth endpoints are accessible
3. Check browser console for errors
4. Verify OAuth credentials in .env file

### Issue: "User not created after OAuth login"
**Solutions:**
1. Check MongoDB connection
2. Verify User.js schema matches email field
3. Check backend logs for database errors
4. Verify OAuth provider profile has email

### Issue: "Token not being stored"
**Solutions:**
1. Check localStorage is enabled
2. Verify token is returned from backend
3. Check browser console for errors
4. Verify OAuthCallback.jsx is receiving token

### Issue: "Callback URL mismatch"
**Solutions:**
1. Update Google/GitHub OAuth app settings
2. Verify BACKEND_URL in .env matches registered URL
3. Check for trailing slashes in URLs
4. Verify CORS settings if different domain

## Performance Optimization

### Frontend
- Lazy load OAuth buttons component
- PKCE generation is async (non-blocking)
- Loading states prevent double-submission
- Mobile-optimized button sizes

### Backend
- Passport strategy caching
- MongoDB indexes on OAuth IDs
- Token generation is fast (JWT)
- Minimal database queries per login

## Future Enhancements

1. **Additional Providers**
   - Microsoft Azure AD
   - LinkedIn OAuth
   - Apple Sign In

2. **Security Improvements**
   - Refresh token rotation
   - Device fingerprinting
   - 2FA integration

3. **User Experience**
   - Account linking UI
   - OAuth scope request transparency
   - Login history tracking

4. **Analytics**
   - OAuth conversion tracking
   - Provider performance metrics
   - Failed attempt analytics

## References

- [RFC 6749 - OAuth 2.0 Authorization Framework](https://tools.ietf.org/html/rfc6749)
- [RFC 7636 - PKCE](https://tools.ietf.org/html/rfc7636)
- [Passport.js Documentation](http://www.passportjs.org/)
- [Google OAuth 2.0](https://developers.google.com/identity/protocols/oauth2)
- [GitHub OAuth 2.0](https://docs.github.com/en/developers/apps/building-oauth-apps)

## Support

For issues or questions about OAuth implementation, contact the development team or check the main README.md file.
