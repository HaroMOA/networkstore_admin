# DiscountsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**discountsControllerCreate**](#discountscontrollercreate) | **POST** /api/v1/discounts | Create discount code (Admin)|
|[**discountsControllerFindAll**](#discountscontrollerfindall) | **GET** /api/v1/discounts | Get all discount codes (Admin)|
|[**discountsControllerFindOne**](#discountscontrollerfindone) | **GET** /api/v1/discounts/{id} | Get discount by ID (Admin)|
|[**discountsControllerGetMyUsage**](#discountscontrollergetmyusage) | **GET** /api/v1/discounts/my-usage | Get my discount usage history|
|[**discountsControllerGetStatistics**](#discountscontrollergetstatistics) | **GET** /api/v1/discounts/statistics | Get discount statistics (Admin)|
|[**discountsControllerRemove**](#discountscontrollerremove) | **DELETE** /api/v1/discounts/{id} | Delete discount code (Admin)|
|[**discountsControllerUpdate**](#discountscontrollerupdate) | **PATCH** /api/v1/discounts/{id} | Update discount code (Admin)|
|[**discountsControllerValidate**](#discountscontrollervalidate) | **POST** /api/v1/discounts/validate | Validate discount code|

# **discountsControllerCreate**
> discountsControllerCreate(createDiscountDto)


### Example

```typescript
import {
    DiscountsApi,
    Configuration,
    CreateDiscountDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DiscountsApi(configuration);

let createDiscountDto: CreateDiscountDto; //

const { status, data } = await apiInstance.discountsControllerCreate(
    createDiscountDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createDiscountDto** | **CreateDiscountDto**|  | |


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
|**201** | Discount created successfully |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **discountsControllerFindAll**
> discountsControllerFindAll()


### Example

```typescript
import {
    DiscountsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DiscountsApi(configuration);

let page: string; // (optional) (default to undefined)
let limit: string; // (optional) (default to undefined)
let status: 'all' | 'active' | 'expired' | 'inactive'; // (optional) (default to undefined)

const { status, data } = await apiInstance.discountsControllerFindAll(
    page,
    limit,
    status
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **page** | [**string**] |  | (optional) defaults to undefined|
| **limit** | [**string**] |  | (optional) defaults to undefined|
| **status** | [**&#39;all&#39; | &#39;active&#39; | &#39;expired&#39; | &#39;inactive&#39;**]**Array<&#39;all&#39; &#124; &#39;active&#39; &#124; &#39;expired&#39; &#124; &#39;inactive&#39;>** |  | (optional) defaults to undefined|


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
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **discountsControllerFindOne**
> discountsControllerFindOne()


### Example

```typescript
import {
    DiscountsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DiscountsApi(configuration);

let id: number; //Discount ID (default to undefined)

const { status, data } = await apiInstance.discountsControllerFindOne(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | Discount ID | defaults to undefined|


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
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **discountsControllerGetMyUsage**
> discountsControllerGetMyUsage()


### Example

```typescript
import {
    DiscountsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DiscountsApi(configuration);

const { status, data } = await apiInstance.discountsControllerGetMyUsage();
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
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **discountsControllerGetStatistics**
> discountsControllerGetStatistics()


### Example

```typescript
import {
    DiscountsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DiscountsApi(configuration);

const { status, data } = await apiInstance.discountsControllerGetStatistics();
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
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **discountsControllerRemove**
> discountsControllerRemove()


### Example

```typescript
import {
    DiscountsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DiscountsApi(configuration);

let id: number; //Discount ID (default to undefined)

const { status, data } = await apiInstance.discountsControllerRemove(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | Discount ID | defaults to undefined|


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
|**204** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **discountsControllerUpdate**
> discountsControllerUpdate(updateDiscountDto)


### Example

```typescript
import {
    DiscountsApi,
    Configuration,
    UpdateDiscountDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DiscountsApi(configuration);

let id: number; //Discount ID (default to undefined)
let updateDiscountDto: UpdateDiscountDto; //

const { status, data } = await apiInstance.discountsControllerUpdate(
    id,
    updateDiscountDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateDiscountDto** | **UpdateDiscountDto**|  | |
| **id** | [**number**] | Discount ID | defaults to undefined|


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
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **discountsControllerValidate**
> discountsControllerValidate(validateDiscountDto)


### Example

```typescript
import {
    DiscountsApi,
    Configuration,
    ValidateDiscountDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new DiscountsApi(configuration);

let validateDiscountDto: ValidateDiscountDto; //

const { status, data } = await apiInstance.discountsControllerValidate(
    validateDiscountDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **validateDiscountDto** | **ValidateDiscountDto**|  | |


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
|**200** | Discount code is valid |  -  |
|**400** | Invalid or expired discount code |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

