# AuthApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**authControllerChangePassword**](#authcontrollerchangepassword) | **POST** /api/v1/auth/change-password | Change user password|
|[**authControllerForgotPassword**](#authcontrollerforgotpassword) | **POST** /api/v1/auth/forgot-password | Request password reset link|
|[**authControllerGetOAuthAccounts**](#authcontrollergetoauthaccounts) | **GET** /api/v1/auth/oauth-accounts | Get linked OAuth accounts|
|[**authControllerGetProfile**](#authcontrollergetprofile) | **GET** /api/v1/auth/profile | Get current user profile|
|[**authControllerGetSession**](#authcontrollergetsession) | **GET** /api/v1/auth/session | Get current session state (guest or authenticated)|
|[**authControllerGetVerificationStatus**](#authcontrollergetverificationstatus) | **GET** /api/v1/auth/verification-status | Get email verification status|
|[**authControllerGoogleAuth**](#authcontrollergoogleauth) | **GET** /api/v1/auth/google | Login with Google (redirects to Google)|
|[**authControllerGoogleAuthCallback**](#authcontrollergoogleauthcallback) | **GET** /api/v1/auth/google/callback | Google OAuth callback (handled automatically)|
|[**authControllerLogin**](#authcontrollerlogin) | **POST** /api/v1/auth/login | Login with email and password|
|[**authControllerLogout**](#authcontrollerlogout) | **POST** /api/v1/auth/logout | Logout user and clear cookies (no body needed)|
|[**authControllerRefreshToken**](#authcontrollerrefreshtoken) | **POST** /api/v1/auth/refresh | Refresh access token from cookie|
|[**authControllerRegister**](#authcontrollerregister) | **POST** /api/v1/auth/register | Register a new user account and auto-login|
|[**authControllerResendVerificationEmail**](#authcontrollerresendverificationemail) | **POST** /api/v1/auth/resend-verification | Resend verification email|
|[**authControllerResetPassword**](#authcontrollerresetpassword) | **POST** /api/v1/auth/reset-password | Reset password with token|
|[**authControllerSetPassword**](#authcontrollersetpassword) | **POST** /api/v1/auth/set-password | Set password for OAuth-only account|
|[**authControllerUnlinkOAuth**](#authcontrollerunlinkoauth) | **POST** /api/v1/auth/unlink-oauth | Unlink OAuth account|
|[**authControllerUpdateProfile**](#authcontrollerupdateprofile) | **PATCH** /api/v1/auth/profile | Update current user profile|
|[**authControllerVerifyEmail**](#authcontrollerverifyemail) | **POST** /api/v1/auth/verify-email | Verify email address with token|
|[**authControllerVerifyEmailGet**](#authcontrollerverifyemailget) | **GET** /api/v1/auth/verify-email | Verify email via link (redirects to frontend)|

# **authControllerChangePassword**
> authControllerChangePassword(changePasswordDto)


### Example

```typescript
import {
    AuthApi,
    Configuration,
    ChangePasswordDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let changePasswordDto: ChangePasswordDto; //

const { status, data } = await apiInstance.authControllerChangePassword(
    changePasswordDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **changePasswordDto** | **ChangePasswordDto**|  | |


### Return type

void (empty response body)

### Authorization

[JWT-auth](../README.md#JWT-auth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Password changed successfully |  -  |
|**400** | Current password incorrect or password reused |  -  |
|**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerForgotPassword**
> authControllerForgotPassword(forgotPasswordDto)


### Example

```typescript
import {
    AuthApi,
    Configuration,
    ForgotPasswordDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let forgotPasswordDto: ForgotPasswordDto; //

const { status, data } = await apiInstance.authControllerForgotPassword(
    forgotPasswordDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **forgotPasswordDto** | **ForgotPasswordDto**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | If email exists, reset link sent (same response for security) |  -  |
|**400** | Validation error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerGetOAuthAccounts**
> authControllerGetOAuthAccounts()


### Example

```typescript
import {
    AuthApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.authControllerGetOAuthAccounts();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | List of linked OAuth accounts |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerGetProfile**
> authControllerGetProfile()


### Example

```typescript
import {
    AuthApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.authControllerGetProfile();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

[JWT-auth](../README.md#JWT-auth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | User profile retrieved successfully |  -  |
|**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerGetSession**
> authControllerGetSession()


### Example

```typescript
import {
    AuthApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.authControllerGetSession();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Session state returned (never 401) |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerGetVerificationStatus**
> authControllerGetVerificationStatus()


### Example

```typescript
import {
    AuthApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.authControllerGetVerificationStatus();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Returns verification status |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerGoogleAuth**
> authControllerGoogleAuth()


### Example

```typescript
import {
    AuthApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.authControllerGoogleAuth();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**302** | Redirects to Google OAuth |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerGoogleAuthCallback**
> authControllerGoogleAuthCallback()


### Example

```typescript
import {
    AuthApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.authControllerGoogleAuthCallback();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**302** | Redirects to frontend with token |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerLogin**
> authControllerLogin(loginDto)


### Example

```typescript
import {
    AuthApi,
    Configuration,
    LoginDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let loginDto: LoginDto; //

const { status, data } = await apiInstance.authControllerLogin(
    loginDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **loginDto** | **LoginDto**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Login successful, tokens set in HTTP-only cookies |  -  |
|**401** | Invalid credentials or account locked |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerLogout**
> authControllerLogout()


### Example

```typescript
import {
    AuthApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.authControllerLogout();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

[JWT-auth](../README.md#JWT-auth)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Logged out successfully |  -  |
|**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerRefreshToken**
> authControllerRefreshToken()


### Example

```typescript
import {
    AuthApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

const { status, data } = await apiInstance.authControllerRefreshToken();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | New access token set in cookie |  -  |
|**401** | Invalid refresh token |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerRegister**
> authControllerRegister(registerDto)


### Example

```typescript
import {
    AuthApi,
    Configuration,
    RegisterDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let registerDto: RegisterDto; //

const { status, data } = await apiInstance.authControllerRegister(
    registerDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **registerDto** | **RegisterDto**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | User registered and logged in successfully |  -  |
|**400** | Validation error |  -  |
|**409** | Email already registered |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerResendVerificationEmail**
> authControllerResendVerificationEmail()


### Example

```typescript
import {
    AuthApi,
    Configuration,
    ResendVerificationDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let resendVerificationDto: ResendVerificationDto; // (optional)

const { status, data } = await apiInstance.authControllerResendVerificationEmail(
    resendVerificationDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **resendVerificationDto** | **ResendVerificationDto**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Verification email sent |  -  |
|**400** | Email already verified or rate limited |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerResetPassword**
> authControllerResetPassword(resetPasswordDto)


### Example

```typescript
import {
    AuthApi,
    Configuration,
    ResetPasswordDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let resetPasswordDto: ResetPasswordDto; //

const { status, data } = await apiInstance.authControllerResetPassword(
    resetPasswordDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **resetPasswordDto** | **ResetPasswordDto**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Password reset successfully |  -  |
|**400** | Invalid or expired token |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerSetPassword**
> authControllerSetPassword(authControllerSetPasswordRequest)


### Example

```typescript
import {
    AuthApi,
    Configuration,
    AuthControllerSetPasswordRequest
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let authControllerSetPasswordRequest: AuthControllerSetPasswordRequest; //

const { status, data } = await apiInstance.authControllerSetPassword(
    authControllerSetPasswordRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **authControllerSetPasswordRequest** | **AuthControllerSetPasswordRequest**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Password set successfully |  -  |
|**400** | Password already set |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerUnlinkOAuth**
> authControllerUnlinkOAuth(authControllerUnlinkOAuthRequest)


### Example

```typescript
import {
    AuthApi,
    Configuration,
    AuthControllerUnlinkOAuthRequest
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let authControllerUnlinkOAuthRequest: AuthControllerUnlinkOAuthRequest; //

const { status, data } = await apiInstance.authControllerUnlinkOAuth(
    authControllerUnlinkOAuthRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **authControllerUnlinkOAuthRequest** | **AuthControllerUnlinkOAuthRequest**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OAuth account unlinked |  -  |
|**400** | Cannot unlink only login method |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerUpdateProfile**
> authControllerUpdateProfile(updateProfileDto)


### Example

```typescript
import {
    AuthApi,
    Configuration,
    UpdateProfileDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let updateProfileDto: UpdateProfileDto; //

const { status, data } = await apiInstance.authControllerUpdateProfile(
    updateProfileDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateProfileDto** | **UpdateProfileDto**|  | |


### Return type

void (empty response body)

### Authorization

[JWT-auth](../README.md#JWT-auth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Profile updated successfully |  -  |
|**401** | Unauthorized |  -  |
|**409** | Email already taken |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerVerifyEmail**
> authControllerVerifyEmail(verifyEmailDto)


### Example

```typescript
import {
    AuthApi,
    Configuration,
    VerifyEmailDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let verifyEmailDto: VerifyEmailDto; //

const { status, data } = await apiInstance.authControllerVerifyEmail(
    verifyEmailDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **verifyEmailDto** | **VerifyEmailDto**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Email verified successfully |  -  |
|**400** | Invalid or expired token |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerVerifyEmailGet**
> authControllerVerifyEmailGet()


### Example

```typescript
import {
    AuthApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AuthApi(configuration);

let token: any; //Verification token (default to undefined)

const { status, data } = await apiInstance.authControllerVerifyEmailGet(
    token
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **token** | **any** | Verification token | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**302** | Redirects to frontend |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

