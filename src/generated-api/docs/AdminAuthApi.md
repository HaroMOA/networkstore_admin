# AdminAuthApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**adminAuthControllerAdminLogin**](#adminauthcontrolleradminlogin) | **POST** /api/v1/auth/admin/login | Admin login - returns tokens in JSON, no cookies|
|[**adminAuthControllerAdminLogout**](#adminauthcontrolleradminlogout) | **POST** /api/v1/auth/admin/logout | Admin logout - token from request body|
|[**adminAuthControllerAdminRefreshToken**](#adminauthcontrolleradminrefreshtoken) | **POST** /api/v1/auth/admin/refresh | Refresh admin access token from request body|

# **adminAuthControllerAdminLogin**
> adminAuthControllerAdminLogin(loginDto)


### Example

```typescript
import {
    AdminAuthApi,
    Configuration,
    LoginDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AdminAuthApi(configuration);

let loginDto: LoginDto; //

const { status, data } = await apiInstance.adminAuthControllerAdminLogin(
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
|**200** | Admin login successful, tokens in response body |  -  |
|**401** | Invalid credentials or not an admin account |  -  |
|**403** | Account does not have admin privileges |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **adminAuthControllerAdminLogout**
> adminAuthControllerAdminLogout()


### Example

```typescript
import {
    AdminAuthApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AdminAuthApi(configuration);

const { status, data } = await apiInstance.adminAuthControllerAdminLogout();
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
|**200** | Logged out successfully |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **adminAuthControllerAdminRefreshToken**
> adminAuthControllerAdminRefreshToken()


### Example

```typescript
import {
    AdminAuthApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AdminAuthApi(configuration);

const { status, data } = await apiInstance.adminAuthControllerAdminRefreshToken();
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
|**200** | New tokens returned |  -  |
|**401** | Invalid refresh token |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

