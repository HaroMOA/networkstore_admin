# AddressesApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**addressesControllerCreate**](#addressescontrollercreate) | **POST** /api/v1/addresses | Create new address|
|[**addressesControllerFindAll**](#addressescontrollerfindall) | **GET** /api/v1/addresses | Get all addresses|
|[**addressesControllerFindDefault**](#addressescontrollerfinddefault) | **GET** /api/v1/addresses/default | Get default address|
|[**addressesControllerFindOne**](#addressescontrollerfindone) | **GET** /api/v1/addresses/{id} | Get address by ID|
|[**addressesControllerRemove**](#addressescontrollerremove) | **DELETE** /api/v1/addresses/{id} | Delete address|
|[**addressesControllerSetDefault**](#addressescontrollersetdefault) | **PATCH** /api/v1/addresses/{id}/default | Set address as default|
|[**addressesControllerUpdate**](#addressescontrollerupdate) | **PATCH** /api/v1/addresses/{id} | Update address|

# **addressesControllerCreate**
> any addressesControllerCreate(createAddressDto)

Create a new shipping/billing address for authenticated user. First address is automatically set as default.

### Example

```typescript
import {
    AddressesApi,
    Configuration,
    CreateAddressDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

let createAddressDto: CreateAddressDto; //

const { status, data } = await apiInstance.addressesControllerCreate(
    createAddressDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createAddressDto** | **CreateAddressDto**|  | |


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Address created successfully |  -  |
|**400** | Bad request - Invalid data or phone format |  -  |
|**401** | Unauthorized - Authentication required |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **addressesControllerFindAll**
> any addressesControllerFindAll()

Get all addresses for authenticated user. Default address appears first.

### Example

```typescript
import {
    AddressesApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

const { status, data } = await apiInstance.addressesControllerFindAll();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Addresses retrieved successfully |  -  |
|**401** | Unauthorized - Authentication required |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **addressesControllerFindDefault**
> addressesControllerFindDefault()

Get the default address for authenticated user.

### Example

```typescript
import {
    AddressesApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

const { status, data } = await apiInstance.addressesControllerFindDefault();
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
|**200** | Default address retrieved successfully |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**404** | No default address found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **addressesControllerFindOne**
> addressesControllerFindOne()

Get a specific address by ID. Validates ownership.

### Example

```typescript
import {
    AddressesApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

let id: number; //Address ID (default to undefined)

const { status, data } = await apiInstance.addressesControllerFindOne(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | Address ID | defaults to undefined|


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
|**200** | Address retrieved successfully |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**403** | Forbidden - Not owner of this address |  -  |
|**404** | Address not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **addressesControllerRemove**
> any addressesControllerRemove()

Delete an address. If deleting default address, automatically sets another as default.

### Example

```typescript
import {
    AddressesApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

let id: number; //Address ID (default to undefined)

const { status, data } = await apiInstance.addressesControllerRemove(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | Address ID | defaults to undefined|


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Address deleted successfully |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**403** | Forbidden - Not owner of this address |  -  |
|**404** | Address not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **addressesControllerSetDefault**
> any addressesControllerSetDefault()

Set an address as default. Automatically unsets other default addresses.

### Example

```typescript
import {
    AddressesApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

let id: number; //Address ID (default to undefined)

const { status, data } = await apiInstance.addressesControllerSetDefault(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | Address ID | defaults to undefined|


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Default address set successfully |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**403** | Forbidden - Not owner of this address |  -  |
|**404** | Address not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **addressesControllerUpdate**
> addressesControllerUpdate(updateAddressDto)

Update an existing address. Validates ownership.

### Example

```typescript
import {
    AddressesApi,
    Configuration,
    UpdateAddressDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new AddressesApi(configuration);

let id: number; //Address ID (default to undefined)
let updateAddressDto: UpdateAddressDto; //

const { status, data } = await apiInstance.addressesControllerUpdate(
    id,
    updateAddressDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateAddressDto** | **UpdateAddressDto**|  | |
| **id** | [**number**] | Address ID | defaults to undefined|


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
|**200** | Address updated successfully |  -  |
|**400** | Bad request - Invalid data or phone format |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**403** | Forbidden - Not owner of this address |  -  |
|**404** | Address not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

