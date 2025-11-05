# JWT Authentication Implementation

This document explains how JWT (JSON Web Token) authentication has been implemented in the Django application.

## What is JWT?

JSON Web Token (JWT) is an open standard (RFC 7519) that defines a compact and self-contained way for securely transmitting information between parties as a JSON object. This information can be verified and trusted because it is digitally signed.

## How JWT Works in Our Application

### 1. Installation
We installed the `djangorestframework-simplejwt` package:
```bash
pip install djangorestframework-simplejwt
```

### 2. Configuration
We added the following to `settings.py`:

```python
INSTALLED_APPS = [
    # ... other apps
    'rest_framework_simplejwt',
]

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticated',
    ],
}

from datetime import timedelta

SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=60),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=1),
    'ROTATE_REFRESH_TOKENS': True,
    'BLACKLIST_AFTER_ROTATION': True,
    # ... other settings
}
```

### 3. URL Configuration
We added JWT endpoints to `urls.py`:

```python
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
    TokenVerifyView,
)

urlpatterns = [
    # ... other URLs
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/token/verify/', TokenVerifyView.as_view(), name='token_verify'),
]
```

## Authentication Flow

### 1. User Login
To authenticate a user, send a POST request to `/api/token/`:

```bash
curl -X POST http://127.0.0.1:8000/api/token/ \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "testpass123"}'
```

Response:
```json
{
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "access": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

### 2. Accessing Protected Endpoints
Include the access token in the Authorization header:

```bash
curl -X GET http://127.0.0.1:8000/restaurant/api/restaurants/ \
  -H "Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
```

### 3. Token Refresh
When the access token expires, use the refresh token to get a new one:

```bash
curl -X POST http://127.0.0.1:8000/api/token/refresh/ \
  -H "Content-Type: application/json" \
  -d '{"refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."}'
```

### 4. Token Verification
Verify a token without refreshing it:

```bash
curl -X POST http://127.0.0.1:8000/api/token/verify/ \
  -H "Content-Type: application/json" \
  -d '{"token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."}'
```

## Frontend Implementation

### 1. Storing Tokens
Tokens are stored in localStorage:
```javascript
localStorage.setItem('access_token', access);
localStorage.setItem('refresh_token', refresh);
```

### 2. Using Tokens in Requests
We created an axios interceptor to automatically add tokens:
```javascript
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
```

### 3. Automatic Token Refresh
The interceptor also handles automatic token refresh:
```javascript
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
          const response = await axios.post('/api/token/refresh/', {
            refresh: refreshToken
          });
          
          const { access } = response.data;
          localStorage.setItem('access_token', access);
          
          originalRequest.headers.Authorization = `Bearer ${access}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Logout user if refresh fails
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);
```

## Security Considerations

1. **Token Expiration**: Access tokens expire in 60 minutes, refresh tokens in 1 day
2. **HTTPS**: Always use HTTPS in production
3. **Token Storage**: Store tokens securely (localStorage is acceptable for web apps)
4. **Token Rotation**: Refresh tokens are rotated after use
5. **Token Blacklisting**: Expired tokens are blacklisted

## Testing Authentication

You can test the authentication with the provided test script:
```bash
python test_jwt.py
```

This script will:
1. Obtain JWT tokens
2. Test protected endpoints
3. Refresh tokens
4. Verify tokens

## Custom Views

We also created custom views for user registration and profile retrieval:

### Current User View
```python
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user(request):
    user = request.user
    return Response({
        'id': user.id,
        'username': user.username,
        'email': user.email,
        'first_name': user.first_name,
        'last_name': user.last_name,
    })
```

### User Registration View
```python
@api_view(['POST'])
def register_user(request):
    username = request.data.get('username')
    password = request.data.get('password')
    email = request.data.get('email', '')
    
    user = User.objects.create_user(username, email, password)
    refresh = RefreshToken.for_user(user)
    
    return Response({
        'user': {
            'id': user.id,
            'username': user.username,
            'email': user.email,
        },
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }, status=201)
```