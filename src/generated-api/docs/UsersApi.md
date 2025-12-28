# UsersApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**usersControllerGetAdminProfile**](#userscontrollergetadminprofile) | **GET** /api/v1/users/admin/profile | Get admin profile|
|[**usersControllerGetAllUsers**](#userscontrollergetallusers) | **GET** /api/v1/users | Get all users|
|[**usersControllerGetUserById**](#userscontrollergetuserbyid) | **GET** /api/v1/users/{id} | Get user by ID|
|[**usersControllerGetUsersStatistics**](#userscontrollergetusersstatistics) | **GET** /api/v1/users/statistics | Get users statistics|
|[**usersControllerUpdateAdminProfile**](#userscontrollerupdateadminprofile) | **PATCH** /api/v1/users/admin/profile | Update admin profile|
|[**usersControllerUpdateUserStatus**](#userscontrollerupdateuserstatus) | **PATCH** /api/v1/users/{id}/status | Update user status|

# **usersControllerGetAdminProfile**
> usersControllerGetAdminProfile()

Retrieve current admin user profile information. Requires admin role.

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

const { status, data } = await apiInstance.usersControllerGetAdminProfile();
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
|**200** | Admin profile retrieved successfully |  -  |
|**401** | Unauthorized - Invalid or missing token |  -  |
|**403** | Forbidden - Not an admin user |  -  |
|**404** | Admin not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **usersControllerGetAllUsers**
> usersControllerGetAllUsers()

Retrieve paginated list of users with filters. Admin only.

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let page: number; //Page number (optional) (default to 1)
let limit: number; //Number of items per page (optional) (default to 20)
let search: string; //Search by name or email (optional) (default to undefined)
let role: 'all' | 'admin' | 'customer'; //Filter by role (optional) (default to undefined)
let status: 'all' | 'active' | 'inactive'; //Filter by account status (optional) (default to undefined)

const { status, data } = await apiInstance.usersControllerGetAllUsers(
    page,
    limit,
    search,
    role,
    status
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **page** | [**number**] | Page number | (optional) defaults to 1|
| **limit** | [**number**] | Number of items per page | (optional) defaults to 20|
| **search** | [**string**] | Search by name or email | (optional) defaults to undefined|
| **role** | [**&#39;all&#39; | &#39;admin&#39; | &#39;customer&#39;**]**Array<&#39;all&#39; &#124; &#39;admin&#39; &#124; &#39;customer&#39;>** | Filter by role | (optional) defaults to undefined|
| **status** | [**&#39;all&#39; | &#39;active&#39; | &#39;inactive&#39;**]**Array<&#39;all&#39; &#124; &#39;active&#39; &#124; &#39;inactive&#39;>** | Filter by account status | (optional) defaults to undefined|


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
|**200** | Users retrieved successfully |  -  |
|**401** | Unauthorized |  -  |
|**403** | Forbidden - Not an admin |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **usersControllerGetUserById**
> usersControllerGetUserById()

Retrieve detailed information about a specific user. Admin only.

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: number; //User ID (default to undefined)

const { status, data } = await apiInstance.usersControllerGetUserById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | User ID | defaults to undefined|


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
|**200** | User found |  -  |
|**401** | Unauthorized |  -  |
|**403** | Forbidden - Not an admin |  -  |
|**404** | User not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **usersControllerGetUsersStatistics**
> usersControllerGetUsersStatistics()

Retrieve statistics about users (total, active, new users, etc.). Admin only.

### Example

```typescript
import {
    UsersApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

const { status, data } = await apiInstance.usersControllerGetUsersStatistics();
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
|**200** | Statistics retrieved successfully |  -  |
|**401** | Unauthorized |  -  |
|**403** | Forbidden - Not an admin |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **usersControllerUpdateAdminProfile**
> usersControllerUpdateAdminProfile(updateAdminProfileDto)

Update current admin profile. Only full_name and phone can be updated. Email, role, and account status cannot be changed for security reasons.

### Example

```typescript
import {
    UsersApi,
    Configuration,
    UpdateAdminProfileDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let updateAdminProfileDto: UpdateAdminProfileDto; //

const { status, data } = await apiInstance.usersControllerUpdateAdminProfile(
    updateAdminProfileDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateAdminProfileDto** | **UpdateAdminProfileDto**|  | |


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
|**200** | Admin profile updated successfully |  -  |
|**401** | Unauthorized - Invalid or missing token |  -  |
|**403** | Forbidden - Not an admin user |  -  |
|**404** | Admin not found |  -  |
|**409** | Conflict - Account inactive or invalid operation |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **usersControllerUpdateUserStatus**
> usersControllerUpdateUserStatus(updateUserStatusDto)

Block or unblock a user account. Cannot modify admin accounts. Admin only.

### Example

```typescript
import {
    UsersApi,
    Configuration,
    UpdateUserStatusDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new UsersApi(configuration);

let id: number; //User ID (default to undefined)
let updateUserStatusDto: UpdateUserStatusDto; //

const { status, data } = await apiInstance.usersControllerUpdateUserStatus(
    id,
    updateUserStatusDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateUserStatusDto** | **UpdateUserStatusDto**|  | |
| **id** | [**number**] | User ID | defaults to undefined|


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
|**200** | User status updated successfully |  -  |
|**401** | Unauthorized |  -  |
|**403** | Forbidden - Cannot modify admin accounts or self |  -  |
|**404** | User not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

